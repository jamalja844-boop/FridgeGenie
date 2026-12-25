import React, { useState, useEffect, useCallback } from 'react';
import { Camera, Upload, Loader2, AlertCircle } from 'lucide-react';
import { DietaryFilter, Recipe, AppView, ShoppingItem } from './types';
import Sidebar from './components/Sidebar';
import RecipeCard from './components/RecipeCard';
import CookingMode from './components/CookingMode';
import FridgeScene from './components/FridgeScene';
import Wordmark from './components/Wordmark';
import { analyzeFridgeAndGetRecipes, blobToBase64 } from './services/geminiService';

// Below this width the sidebar is a drawer (see index.css)
const isSmallScreen = () => window.matchMedia('(max-width: 1023px)').matches;

const App: React.FC = () => {
  const [view, setView] = useState<AppView>('HOME');
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [shoppingList, setShoppingList] = useState<ShoppingItem[]>(() => {
    const saved = localStorage.getItem('fridge-genie-list');
    return saved ? JSON.parse(saved) : [];
  });
  const [activeFilters, setActiveFilters] = useState<DietaryFilter[]>([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem('fridge-genie-list', JSON.stringify(shoppingList));
  }, [shoppingList]);

  // Handlers
  const handleToggleFilter = (filter: DietaryFilter) => {
    setActiveFilters(prev => 
      prev.includes(filter) 
        ? prev.filter(f => f !== filter) 
        : [...prev, filter]
    );
  };

  const handleToggleShoppingItem = (id: string) => {
    setShoppingList(prev => prev.map(item => 
      item.id === id ? { ...item, checked: !item.checked } : item
    ));
  };

  const handleAddShoppingItem = (name: string) => {
      setShoppingList(prev => [...prev, { id: Date.now().toString(), name, checked: false }]);
  };

  const handleClearShoppingList = () => setShoppingList([]);

  const handleAddMissingIngredients = (items: string[]) => {
    const newItems = items.map(name => ({
      id: Date.now() + Math.random().toString(),
      name,
      checked: false
    }));
    setShoppingList(prev => [...prev, ...newItems]);
    if (isSmallScreen()) setIsSidebarOpen(true); // Open the drawer to show the items were added
  };

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      try {
        setAnalyzing(true);
        setView('ANALYZING');
        setError(null);
        
        // Preview
        const base64 = await blobToBase64(file);
        setUploadedImage(`data:image/jpeg;base64,${base64}`);
        
        // Analyze
        const fetchedRecipes = await analyzeFridgeAndGetRecipes(base64, activeFilters);
        setRecipes(fetchedRecipes);
        setView('RESULTS');
      } catch (err: any) {
        setError(err.message || "Failed to analyze image. Please try again.");
        setView('HOME');
      } finally {
        setAnalyzing(false);
      }
    }
  };

  const renderContent = () => {
    switch (view) {
      case 'HOME':
        return (
          <div className="home">
            <div>
              <h2>What’s in your fridge?</h2>
              <p>Take a photo of your open fridge or pantry. You get five recipes that start from what you already have.</p>

              {error && (
                <div className="error" role="alert">
                  <AlertCircle size={20} strokeWidth={1.75} /> {error}
                </div>
              )}

              <div className="picks">
                <label className="btn btn-primary btn-lg camera">
                  <input type="file" accept="image/*" capture="environment" onChange={handleFileSelect} className="sr-only" />
                  <Camera size={20} strokeWidth={1.75} /> Take a photo
                </label>
                <label className="btn btn-primary btn-lg library">
                  <input type="file" accept="image/*" onChange={handleFileSelect} className="sr-only" />
                  <Upload size={20} strokeWidth={1.75} /> Choose a photo
                </label>
              </div>
            </div>
            <FridgeScene />
          </div>
        );

      case 'ANALYZING':
        return (
          <div className="busy" role="status">
            {uploadedImage && <img src={uploadedImage} alt="Your photo" />}
            <Loader2 size={32} strokeWidth={1.75} className="spin" />
            <div>
              <h2>Finding your ingredients</h2>
              <p>Then we pick five recipes that use them</p>
            </div>
          </div>
        );

      case 'RESULTS':
        return (
          <div className="results">
            <div className="results-head">
              {uploadedImage && <img src={uploadedImage} alt="Your photo" />}
              <div>
                <h2>Suggested recipes</h2>
                <p>Based on your ingredients and preferences</p>
              </div>
              <button type="button" onClick={() => setView('HOME')} className="btn">Use another photo</button>
            </div>

            {recipes.length === 0 ? (
              <p className="none">No recipes match your dietary needs. Turn one off and use another photo.</p>
            ) : (
              <ul>
                {recipes.map(recipe => (
                  <RecipeCard
                    key={recipe.id}
                    recipe={recipe}
                    onSelect={(r) => {
                      setSelectedRecipe(r);
                      setView('COOKING');
                    }}
                    onAddMissing={handleAddMissingIngredients}
                  />
                ))}
              </ul>
            )}
          </div>
        );

      case 'COOKING':
        // Rendered below, on top of everything else
        return null;
    }
  };

  const isCooking = view === 'COOKING' && selectedRecipe !== null;
  const openItems = shoppingList.filter(item => !item.checked).length;

  return (
    <>
      <div className="shell" inert={isCooking}>
        <Sidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          activeFilters={activeFilters}
          onToggleFilter={handleToggleFilter}
          shoppingList={shoppingList}
          onToggleShoppingItem={handleToggleShoppingItem}
          onClearShoppingList={handleClearShoppingList}
          onAddItem={handleAddShoppingItem}
        />

        <main className="main" inert={isSidebarOpen && isSmallScreen()}>
          <div className="topbar">
            <Wordmark />
            <button type="button" onClick={() => setIsSidebarOpen(true)} className="btn">
              Needs and list{openItems > 0 && ` (${openItems})`}
            </button>
          </div>
          <div className="scroll">{renderContent()}</div>
        </main>
      </div>

      {isCooking && <CookingMode recipe={selectedRecipe} onClose={() => setView('RESULTS')} />}
    </>
  );
};

export default App;

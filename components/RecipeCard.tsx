import React from 'react';
import { Recipe } from '../types';

interface RecipeCardProps {
  recipe: Recipe;
  onSelect: (recipe: Recipe) => void;
  onAddMissing: (items: string[]) => void;
}

const RecipeCard: React.FC<RecipeCardProps> = ({ recipe, onSelect, onAddMissing }) => {
  const missing = recipe.missingIngredients ?? [];
  const inFridge = recipe.ingredients ?? [];
  const facts = [recipe.difficulty, recipe.prepTime, `${recipe.calories} kcal per serving`, ...(recipe.dietaryTags ?? [])];

  return (
    <li className="shelf">
      <div>
        <h3><button type="button" onClick={() => onSelect(recipe)}>{recipe.title}</button></h3>
        <p className="facts">{facts.join(', ')}</p>
        {recipe.description && <p className="about">{recipe.description}</p>}
      </div>

      <dl className="stock">
        {inFridge.length > 0 && (
          <>
            <dt>In your fridge</dt>
            <dd>{inFridge.map((item, i) => <span className="have" key={i}>{item.name}</span>)}</dd>
          </>
        )}
        <dt>To buy</dt>
        <dd>
          {missing.length > 0
            ? missing.map((item, i) => <span className="buy" key={i}>{item.name}</span>)
            : <span className="all">Nothing, you have everything</span>}
        </dd>
      </dl>

      <div className="act">
        <button type="button" className="btn btn-primary" onClick={() => onSelect(recipe)} aria-label={`Cook ${recipe.title}`}>Cook</button>
        {missing.length > 0 && (
          <button
            type="button"
            className="btn"
            onClick={() => onAddMissing(missing.map(i => i.name))}
            aria-label={`Add missing items for ${recipe.title} to shopping list`}
          >
            Add to list
          </button>
        )}
      </div>
    </li>
  );
};

export default RecipeCard;

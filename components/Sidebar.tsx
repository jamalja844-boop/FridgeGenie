import React from 'react';
import { DietaryFilter, ShoppingItem } from '../types';
import { X, Trash2, Plus } from 'lucide-react';
import Wordmark from './Wordmark';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  activeFilters: DietaryFilter[];
  onToggleFilter: (filter: DietaryFilter) => void;
  shoppingList: ShoppingItem[];
  onToggleShoppingItem: (id: string) => void;
  onClearShoppingList: () => void;
  onAddItem: (name: string) => void;
}

const FILTERS: DietaryFilter[] = ['Vegetarian', 'Vegan', 'Gluten-Free', 'Keto', 'Paleo', 'Dairy-Free'];

const Sidebar: React.FC<SidebarProps> = ({
  isOpen,
  onClose,
  activeFilters,
  onToggleFilter,
  shoppingList,
  onToggleShoppingItem,
  onClearShoppingList,
  onAddItem
}) => {
  const [newItemName, setNewItemName] = React.useState('');
  const closeRef = React.useRef<HTMLButtonElement>(null);

  // On small screens the sidebar is a drawer: move focus in, and close with Escape.
  React.useEffect(() => {
    if (!isOpen) return;
    const before = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      if (before?.isConnected) before.focus();
    };
  }, [isOpen]);

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (newItemName.trim()) {
      onAddItem(newItemName.trim());
      setNewItemName('');
    }
  };

  return (
    <>
      {isOpen && <div className="veil" onClick={onClose} />}

      <aside className={isOpen ? 'side open' : 'side'} aria-label="Dietary needs and shopping list">
        <div className="side-head">
          <Wordmark />
          <button type="button" ref={closeRef} onClick={onClose} className="icon-btn" aria-label="Close">
            <X size={20} strokeWidth={1.75} />
          </button>
        </div>

        <div className="side-body">
          <section>
            <div className="side-title"><h2>Dietary needs</h2></div>
            {FILTERS.map(filter => (
              <label key={filter} className="check">
                <input
                  type="checkbox"
                  checked={activeFilters.includes(filter)}
                  onChange={() => onToggleFilter(filter)}
                />
                <span>{filter}</span>
              </label>
            ))}
            <p className="side-note">Used for your next photo</p>
          </section>

          <section>
            <div className="side-title">
              <h2>Shopping list</h2>
              {shoppingList.length > 0 && (
                <button type="button" onClick={onClearShoppingList} className="icon-btn" title="Clear all" aria-label="Clear shopping list">
                  <Trash2 size={18} strokeWidth={1.75} />
                </button>
              )}
            </div>

            <form onSubmit={handleAddItem} className="add">
              <input
                type="text"
                placeholder="Add item"
                aria-label="Add item to shopping list"
                value={newItemName}
                onChange={(e) => setNewItemName(e.target.value)}
              />
              <button type="submit" disabled={!newItemName.trim()} className="btn" aria-label="Add">
                <Plus size={20} strokeWidth={1.75} />
              </button>
            </form>

            {shoppingList.length === 0 ? (
              <p className="side-note">Your list is empty</p>
            ) : (
              shoppingList.map(item => (
                <label key={item.id} className={item.checked ? 'check done' : 'check'}>
                  <input type="checkbox" checked={item.checked} onChange={() => onToggleShoppingItem(item.id)} />
                  <span>{item.name}</span>
                </label>
              ))
            )}
          </section>
        </div>

        <div className="side-foot">Powered by Gemini 3 Pro</div>
      </aside>
    </>
  );
};

export default Sidebar;

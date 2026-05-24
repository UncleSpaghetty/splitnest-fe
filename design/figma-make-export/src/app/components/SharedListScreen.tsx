import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeft, Plus, List, Check, Trash2 } from 'lucide-react';

const initialItems = [
  { id: 1, text: 'Buy milk and eggs', completed: false, addedBy: 'Sarah' },
  { id: 2, text: 'Pay internet bill', completed: true, addedBy: 'You' },
  { id: 3, text: 'Clean the kitchen', completed: false, addedBy: 'Mike' },
  { id: 4, text: 'Schedule AC maintenance', completed: false, addedBy: 'Sarah' },
  { id: 5, text: 'Buy toilet paper', completed: false, addedBy: 'You' }
];

export default function SharedListScreen() {
  const navigate = useNavigate();
  const [items, setItems] = useState(initialItems);
  const [newItem, setNewItem] = useState('');

  const handleToggleItem = (id: number) => {
    setItems(items.map(item =>
      item.id === id ? { ...item, completed: !item.completed } : item
    ));
  };

  const handleDeleteItem = (id: number) => {
    setItems(items.filter(item => item.id !== id));
  };

  const handleAddItem = () => {
    if (newItem.trim()) {
      setItems([
        { id: Date.now(), text: newItem, completed: false, addedBy: 'You' },
        ...items
      ]);
      setNewItem('');
    }
  };

  const activeItems = items.filter(item => !item.completed);
  const completedItems = items.filter(item => item.completed);

  return (
    <div className="flex flex-col min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="flex items-center gap-4 px-6 py-4 border-b border-border bg-card">
        <button
          onClick={() => navigate('/home')}
          className="p-2 -ml-2 hover:bg-secondary rounded-lg transition-colors"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-xl flex-1">Shared List</h1>
        <div className="flex items-center gap-2 px-3 py-1 bg-secondary rounded-lg">
          <List className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">{activeItems.length}</span>
        </div>
      </div>

      {/* Add Item */}
      <div className="px-6 py-4 border-b border-border">
        <div className="flex items-center gap-3">
          <input
            type="text"
            value={newItem}
            onChange={(e) => setNewItem(e.target.value)}
            placeholder="Add a new item..."
            className="flex-1 px-4 py-3 bg-input-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-ring"
            onKeyPress={(e) => e.key === 'Enter' && handleAddItem()}
          />
          <button
            onClick={handleAddItem}
            disabled={!newItem.trim()}
            className="p-3 bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 transition-colors disabled:opacity-50"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="flex-1 px-6 py-4 space-y-6 overflow-y-auto">
        {/* Active Items */}
        {activeItems.length > 0 && (
          <div>
            <h2 className="text-sm text-muted-foreground mb-3">TO DO</h2>
            <div className="space-y-2">
              {activeItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-3 p-4 bg-card border border-border rounded-xl hover:bg-secondary/30 transition-colors group"
                >
                  <button
                    onClick={() => handleToggleItem(item.id)}
                    className="w-6 h-6 rounded-full border-2 border-muted-foreground hover:border-primary transition-colors shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="truncate">{item.text}</p>
                    <p className="text-xs text-muted-foreground">Added by {item.addedBy}</p>
                  </div>
                  <button
                    onClick={() => handleDeleteItem(item.id)}
                    className="p-2 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Completed Items */}
        {completedItems.length > 0 && (
          <div>
            <h2 className="text-sm text-muted-foreground mb-3">COMPLETED</h2>
            <div className="space-y-2">
              {completedItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-3 p-4 bg-card border border-border rounded-xl opacity-60 hover:opacity-100 transition-opacity group"
                >
                  <button
                    onClick={() => handleToggleItem(item.id)}
                    className="w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center shrink-0"
                  >
                    <Check className="w-4 h-4 text-white" />
                  </button>
                  <div className="flex-1 min-w-0">
                    <p className="truncate line-through text-muted-foreground">{item.text}</p>
                    <p className="text-xs text-muted-foreground">Added by {item.addedBy}</p>
                  </div>
                  <button
                    onClick={() => handleDeleteItem(item.id)}
                    className="p-2 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {items.length === 0 && (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center mb-4">
              <List className="w-10 h-10 text-muted-foreground" />
            </div>
            <h3 className="text-lg mb-2">No items yet</h3>
            <p className="text-muted-foreground text-sm max-w-xs">
              Add shopping items, chores, or reminders that your whole house can see and check off
            </p>
          </div>
        )}
      </div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border px-6 py-3">
        <div className="flex items-center justify-around max-w-md mx-auto">
          <button
            onClick={() => navigate('/home')}
            className="flex flex-col items-center gap-1 p-2 text-muted-foreground hover:text-foreground"
          >
            <div className="w-6 h-6 flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-muted-foreground" />
            </div>
            <span className="text-xs">Home</span>
          </button>
          <button
            onClick={() => navigate('/expenses')}
            className="flex flex-col items-center gap-1 p-2 text-muted-foreground hover:text-foreground"
          >
            <List className="w-6 h-6" />
            <span className="text-xs">Expenses</span>
          </button>
          <button className="flex flex-col items-center gap-1 p-2 text-primary">
            <List className="w-6 h-6" />
            <span className="text-xs">List</span>
          </button>
          <button
            onClick={() => navigate('/settings')}
            className="flex flex-col items-center gap-1 p-2 text-muted-foreground hover:text-foreground"
          >
            <List className="w-6 h-6" />
            <span className="text-xs">Settings</span>
          </button>
        </div>
      </nav>
    </div>
  );
}

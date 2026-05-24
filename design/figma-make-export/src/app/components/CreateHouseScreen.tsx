import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Home, ChevronLeft } from 'lucide-react';

export default function CreateHouseScreen() {
  const navigate = useNavigate();
  const [houseName, setHouseName] = useState('');

  const handleCreate = () => {
    if (houseName.trim()) {
      navigate('/invite-roommates');
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <div className="flex items-center gap-4 px-6 py-4 border-b border-border">
        <button
          onClick={() => navigate(-1)}
          className="p-2 -ml-2 hover:bg-secondary rounded-lg transition-colors"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-xl">Create Your House</h1>
      </div>

      <div className="flex-1 px-6 py-8">
        <div className="flex items-center justify-center w-24 h-24 rounded-[1.5rem] bg-gradient-to-br from-blue-500 to-purple-600 mb-8 mx-auto shadow-lg">
          <Home className="w-12 h-12 text-white" />
        </div>

        <div className="space-y-6 max-w-md mx-auto">
          <div>
            <label className="block mb-2">House Name</label>
            <input
              type="text"
              value={houseName}
              onChange={(e) => setHouseName(e.target.value)}
              placeholder="e.g., Sunset Apartment, 221B Baker St"
              className="w-full px-4 py-3 bg-input-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          <p className="text-sm text-muted-foreground">
            Give your shared house a name that everyone will recognize. You can change this later in settings.
          </p>
        </div>
      </div>

      <div className="px-6 pb-8">
        <button
          onClick={handleCreate}
          disabled={!houseName.trim()}
          className="w-full px-6 py-4 bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Continue
        </button>
      </div>
    </div>
  );
}

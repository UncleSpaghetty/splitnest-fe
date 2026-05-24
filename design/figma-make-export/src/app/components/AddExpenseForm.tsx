import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeft, Camera, Users, Calendar } from 'lucide-react';

const categories = ['Food', 'Utilities', 'Household', 'Entertainment', 'Transport', 'Other'];
const roommates = ['You', 'Sarah', 'Mike'];

export default function AddExpenseForm() {
  const navigate = useNavigate();
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Food');
  const [paidBy, setPaidBy] = useState('You');
  const [splitType, setSplitType] = useState('equal');

  const handleSubmit = () => {
    navigate('/expenses');
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Header */}
      <div className="flex items-center gap-4 px-6 py-4 border-b border-border bg-card">
        <button
          onClick={() => navigate(-1)}
          className="p-2 -ml-2 hover:bg-secondary rounded-lg transition-colors"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-xl flex-1">Add Expense</h1>
      </div>

      <div className="flex-1 px-6 py-6 space-y-6">
        {/* Amount */}
        <div>
          <label className="block mb-2">Amount</label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground text-xl">$</span>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="w-full pl-10 pr-4 py-4 bg-input-background border border-border rounded-xl text-2xl focus:outline-none focus:ring-2 focus:ring-ring"
              step="0.01"
            />
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block mb-2">Description</label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="What was this for?"
            className="w-full px-4 py-3 bg-input-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>

        {/* Category */}
        <div>
          <label className="block mb-2">Category</label>
          <div className="grid grid-cols-3 gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-4 py-3 rounded-xl border transition-colors ${
                  category === cat
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'bg-card border-border hover:bg-secondary/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Paid By */}
        <div>
          <label className="block mb-2">Paid By</label>
          <div className="space-y-2">
            {roommates.map((person) => (
              <button
                key={person}
                onClick={() => setPaidBy(person)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl border transition-colors ${
                  paidBy === person
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'bg-card border-border hover:bg-secondary/50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-sm">
                    {person[0]}
                  </div>
                  <span>{person}</span>
                </div>
                {paidBy === person && (
                  <div className="w-5 h-5 rounded-full bg-primary-foreground/20 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-primary-foreground" />
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Split Type */}
        <div>
          <label className="block mb-2">Split</label>
          <div className="flex gap-2">
            <button
              onClick={() => setSplitType('equal')}
              className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl border transition-colors ${
                splitType === 'equal'
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'bg-card border-border hover:bg-secondary/50'
              }`}
            >
              <Users className="w-5 h-5" />
              <span>Equally</span>
            </button>
            <button
              onClick={() => setSplitType('custom')}
              className={`flex-1 px-4 py-3 rounded-xl border transition-colors ${
                splitType === 'custom'
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'bg-card border-border hover:bg-secondary/50'
              }`}
            >
              Custom
            </button>
          </div>
        </div>

        {/* Receipt */}
        <button className="w-full flex items-center justify-center gap-2 px-4 py-4 border-2 border-dashed border-border rounded-xl hover:bg-secondary/50 transition-colors">
          <Camera className="w-5 h-5 text-muted-foreground" />
          <span className="text-muted-foreground">Add Receipt Photo</span>
        </button>

        {/* Date */}
        <div>
          <label className="block mb-2">Date</label>
          <button className="w-full flex items-center gap-3 px-4 py-3 bg-input-background border border-border rounded-xl hover:bg-secondary/50 transition-colors">
            <Calendar className="w-5 h-5 text-muted-foreground" />
            <span>Today, May 24, 2026</span>
          </button>
        </div>
      </div>

      {/* Footer */}
      <div className="px-6 pb-8 pt-4 border-t border-border bg-card space-y-3">
        <button
          onClick={handleSubmit}
          disabled={!amount || !description}
          className="w-full px-6 py-4 bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Add Expense
        </button>
      </div>
    </div>
  );
}

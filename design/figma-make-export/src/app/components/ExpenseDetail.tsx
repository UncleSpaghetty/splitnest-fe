import { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { ChevronLeft, Receipt, MoreVertical, Trash2, Edit, MessageSquare, Send } from 'lucide-react';

const expenseData = {
  id: 1,
  name: 'Groceries',
  amount: 85.50,
  paidBy: 'You',
  date: 'May 24, 2026',
  category: 'Food',
  splits: [
    { person: 'You', amount: 28.50, paid: true },
    { person: 'Sarah', amount: 28.50, paid: false },
    { person: 'Mike', amount: 28.50, paid: false }
  ],
  comments: [
    { person: 'Sarah', message: 'Thanks for getting the groceries!', time: '2 hours ago' },
    { person: 'You', message: 'No problem 👍', time: '1 hour ago' }
  ]
};

export default function ExpenseDetail() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [comment, setComment] = useState('');
  const [showMenu, setShowMenu] = useState(false);

  const handleSendComment = () => {
    if (comment.trim()) {
      setComment('');
    }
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
        <h1 className="text-xl flex-1">Expense Details</h1>
        <button
          onClick={() => setShowMenu(!showMenu)}
          className="p-2 hover:bg-secondary rounded-lg transition-colors relative"
        >
          <MoreVertical className="w-5 h-5" />
          {showMenu && (
            <div className="absolute right-0 top-full mt-2 w-48 bg-card border border-border rounded-xl shadow-lg overflow-hidden z-10">
              <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-secondary/50 transition-colors">
                <Edit className="w-4 h-4" />
                <span>Edit</span>
              </button>
              <button className="w-full flex items-center gap-3 px-4 py-3 text-destructive hover:bg-destructive/10 transition-colors">
                <Trash2 className="w-4 h-4" />
                <span>Delete</span>
              </button>
            </div>
          )}
        </button>
      </div>

      <div className="flex-1 px-6 py-6 pb-24 space-y-6 overflow-y-auto">
        {/* Amount Card */}
        <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-center w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl mb-4 mx-auto">
            <Receipt className="w-8 h-8" />
          </div>
          <h2 className="text-3xl text-center mb-2">${expenseData.amount.toFixed(2)}</h2>
          <p className="text-white/80 text-center">{expenseData.name}</p>
        </div>

        {/* Details */}
        <div className="space-y-3">
          <div className="flex items-center justify-between p-4 bg-card border border-border rounded-xl">
            <span className="text-muted-foreground">Paid by</span>
            <span>{expenseData.paidBy}</span>
          </div>
          <div className="flex items-center justify-between p-4 bg-card border border-border rounded-xl">
            <span className="text-muted-foreground">Date</span>
            <span>{expenseData.date}</span>
          </div>
          <div className="flex items-center justify-between p-4 bg-card border border-border rounded-xl">
            <span className="text-muted-foreground">Category</span>
            <span>{expenseData.category}</span>
          </div>
        </div>

        {/* Split Details */}
        <div>
          <h3 className="text-lg mb-3">Split Details</h3>
          <div className="space-y-2">
            {expenseData.splits.map((split, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 bg-card border border-border rounded-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white">
                    {split.person[0]}
                  </div>
                  <div>
                    <p>{split.person}</p>
                    {split.paid && (
                      <p className="text-xs text-emerald-600">Paid</p>
                    )}
                  </div>
                </div>
                <p className="text-lg">${split.amount.toFixed(2)}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Comments */}
        <div>
          <h3 className="text-lg mb-3">Comments</h3>
          <div className="space-y-3">
            {expenseData.comments.map((comment, index) => (
              <div key={index} className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-sm shrink-0">
                  {comment.person[0]}
                </div>
                <div className="flex-1">
                  <div className="bg-secondary rounded-2xl rounded-tl-sm px-4 py-3">
                    <p className="text-sm mb-1">{comment.person}</p>
                    <p>{comment.message}</p>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1 ml-4">{comment.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Comment Input */}
      <div className="fixed bottom-0 left-0 right-0 px-6 py-4 bg-card border-t border-border">
        <div className="flex items-center gap-3 max-w-md mx-auto">
          <div className="flex-1 relative">
            <MessageSquare className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Add a comment..."
              className="w-full pl-12 pr-4 py-3 bg-input-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-ring"
              onKeyPress={(e) => e.key === 'Enter' && handleSendComment()}
            />
          </div>
          <button
            onClick={handleSendComment}
            disabled={!comment.trim()}
            className="p-3 bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 transition-colors disabled:opacity-50"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeft, UserPlus, Copy, Check } from 'lucide-react';

export default function InviteRoommatesScreen() {
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);
  const inviteCode = 'NEST-XY7Z-9ABC';

  const handleCopy = () => {
    navigator.clipboard.writeText(inviteCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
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
        <h1 className="text-xl">Invite Roommates</h1>
      </div>

      <div className="flex-1 px-6 py-8">
        <div className="flex items-center justify-center w-24 h-24 rounded-[1.5rem] bg-gradient-to-br from-emerald-500 to-teal-600 mb-8 mx-auto shadow-lg">
          <UserPlus className="w-12 h-12 text-white" />
        </div>

        <div className="space-y-6 max-w-md mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl mb-2">Share Your Invite Code</h2>
            <p className="text-muted-foreground">
              Send this code to your roommates so they can join your house
            </p>
          </div>

          <div className="bg-secondary/50 rounded-xl p-6 space-y-4">
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-2">Invite Code</p>
              <p className="text-2xl tracking-wider">{inviteCode}</p>
            </div>

            <button
              onClick={handleCopy}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-5 h-5" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-5 h-5" />
                  <span>Copy Code</span>
                </>
              )}
            </button>
          </div>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-background text-muted-foreground">or</span>
            </div>
          </div>

          <button className="w-full px-6 py-3 border border-border rounded-xl hover:bg-secondary/50 transition-colors">
            Send Invite Link
          </button>
        </div>
      </div>

      <div className="px-6 pb-8 space-y-3">
        <button
          onClick={() => navigate('/home')}
          className="w-full px-6 py-4 bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 transition-colors shadow-sm"
        >
          Continue to Dashboard
        </button>
        <button
          onClick={() => navigate('/home')}
          className="w-full px-6 py-3 text-muted-foreground hover:text-foreground transition-colors"
        >
          Skip for now
        </button>
      </div>
    </div>
  );
}

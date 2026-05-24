import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { Home } from 'lucide-react';

export default function SplashScreen() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/login');
    }, 2000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 px-6">
      <div className="flex items-center justify-center w-24 h-24 rounded-[2rem] bg-white/20 backdrop-blur-sm mb-6 shadow-xl">
        <Home className="w-12 h-12 text-white" />
      </div>
      <h1 className="text-4xl text-white mb-2">SplitNest</h1>
      <p className="text-lg text-white/80">Share expenses, split bills</p>
    </div>
  );
}

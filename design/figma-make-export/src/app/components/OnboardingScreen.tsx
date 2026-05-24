import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Users, Receipt, TrendingUp, ChevronRight } from 'lucide-react';

const slides = [
  {
    icon: Users,
    title: 'Track Together',
    description: 'Create a shared house and invite your roommates to track expenses together in real-time'
  },
  {
    icon: Receipt,
    title: 'Split Bills Easily',
    description: 'Add expenses and split them equally or with custom shares. Attach receipts for transparency'
  },
  {
    icon: TrendingUp,
    title: 'Stay Balanced',
    description: 'See who owes whom at a glance. Settle up with friends and keep track of recurring payments'
  }
];

export default function OnboardingScreen() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      navigate('/create-house');
    }
  };

  const slide = slides[currentSlide];
  const Icon = slide.icon;

  return (
    <div className="flex flex-col min-h-screen bg-background px-6">
      <div className="flex-1 flex flex-col items-center justify-center py-12">
        <div className="flex items-center justify-center w-32 h-32 rounded-[2rem] bg-gradient-to-br from-blue-500 to-purple-600 mb-12 shadow-xl">
          <Icon className="w-16 h-16 text-white" />
        </div>

        <h2 className="text-3xl text-center mb-4 max-w-sm">{slide.title}</h2>
        <p className="text-muted-foreground text-center mb-12 max-w-sm">
          {slide.description}
        </p>

        <div className="flex gap-2 mb-16">
          {slides.map((_, index) => (
            <div
              key={index}
              className={`h-2 rounded-full transition-all ${
                index === currentSlide ? 'w-8 bg-primary' : 'w-2 bg-muted'
              }`}
            />
          ))}
        </div>
      </div>

      <div className="pb-8 space-y-3">
        <button
          onClick={handleNext}
          className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 transition-colors shadow-sm"
        >
          <span>{currentSlide === slides.length - 1 ? 'Get Started' : 'Next'}</span>
          <ChevronRight className="w-5 h-5" />
        </button>

        <button
          onClick={() => navigate('/create-house')}
          className="w-full px-6 py-3 text-muted-foreground hover:text-foreground transition-colors"
        >
          Skip
        </button>
      </div>
    </div>
  );
}

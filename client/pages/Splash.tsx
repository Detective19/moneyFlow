import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import FlowMoneyLogo from '@/components/FlowMoneyLogo';

export default function Splash() {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(() => {
        navigate('/dashboard');
      }, 300);
    }, 2800);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div
      className={`fixed inset-0 bg-white flex flex-col items-center justify-center transition-opacity duration-300 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div className={`flex flex-col items-center gap-8 animate-fade-in`}>
        <div className="opacity-0 animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <div className="text-primary">
            <FlowMoneyLogo size="lg" showText={false} />
          </div>
        </div>

        <div className="text-center opacity-0 animate-fade-in" style={{ animationDelay: '0.6s' }}>
          <h1 className="text-3xl font-700 text-foreground mb-3">FlowMoney</h1>
          <p className="text-base font-400 text-muted-foreground tracking-wide">
            Spend smarter. Save naturally.
          </p>
        </div>
      </div>
    </div>
  );
}

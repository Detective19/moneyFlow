import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import FlowMoneyLogo from '@/components/FlowMoneyLogo';
import { Mail, Lock, ArrowRight } from 'lucide-react';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      navigate('/dashboard');
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <header className="px-4 py-4 sm:px-6 border-b border-border">
        <Link to="/" className="inline-block max-w-5xl mx-auto">
          <FlowMoneyLogo size="sm" showText={true} />
        </Link>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 py-12">
        <div className="w-full max-w-sm">
          {/* Welcome Section */}
          <div className="mb-10">
            <h1 className="text-3xl font-700 text-foreground mb-3">Welcome back</h1>
            <p className="text-sm font-400 text-muted-foreground">
              Sign in to your account to manage your finances
            </p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-5 mb-8">
            {/* Email Input */}
            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm font-500 text-foreground">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-3.5 w-4 h-4 text-muted-foreground" strokeWidth={1.8} />
                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-card border border-border rounded-xl pl-10 pr-4 py-3 text-sm font-400 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-200"
                  required
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="block text-sm font-500 text-foreground">
                  Password
                </label>
                <Link
                  to="#"
                  className="text-xs font-500 text-primary hover:text-primary/80 transition-colors"
                >
                  Forgot?
                </Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-3.5 w-4 h-4 text-muted-foreground" strokeWidth={1.8} />
                <input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-card border border-border rounded-xl pl-10 pr-4 py-3 text-sm font-400 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-200"
                  required
                />
              </div>
            </div>

            {/* Sign In Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-primary text-white rounded-xl py-3 font-600 text-sm transition-all duration-200 hover:bg-primary/90 active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Signing in...
                </>
              ) : (
                <>
                  Sign In
                  <ArrowRight className="w-4 h-4" strokeWidth={2} />
                </>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 mb-8">
            <div className="flex-1 h-px bg-border" />
            <span className="text-xs font-400 text-muted-foreground">or</span>
            <div className="flex-1 h-px bg-border" />
          </div>

          {/* Demo Account */}
          <div className="bg-card border border-border rounded-xl p-4 mb-8">
            <p className="text-xs font-400 text-muted-foreground mb-3">
              Try demo account:
            </p>
            <div className="space-y-1">
              <p className="text-sm font-500 text-foreground">demo@flowmoney.com</p>
              <p className="text-xs font-400 text-muted-foreground">Password: demo123</p>
            </div>
          </div>

          {/* Sign Up Link */}
          <p className="text-center text-sm font-400 text-muted-foreground">
            Don't have an account?{' '}
            <Link to="#" className="font-600 text-primary hover:text-primary/80 transition-colors">
              Sign up
            </Link>
          </p>

          {/* Features */}
          <div className="mt-12 pt-8 border-t border-border space-y-3">
            <div className="flex gap-3">
              <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <div className="w-2 h-2 rounded-full bg-primary" />
              </div>
              <p className="text-xs font-400 text-muted-foreground">
                Secure, encrypted transactions
              </p>
            </div>
            <div className="flex gap-3">
              <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <div className="w-2 h-2 rounded-full bg-primary" />
              </div>
              <p className="text-xs font-400 text-muted-foreground">
                Real-time spending insights
              </p>
            </div>
            <div className="flex gap-3">
              <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <div className="w-2 h-2 rounded-full bg-primary" />
              </div>
              <p className="text-xs font-400 text-muted-foreground">
                Smart savings recommendations
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

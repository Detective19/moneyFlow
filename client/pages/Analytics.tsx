import { Link } from 'react-router-dom';
import FlowMoneyLogo from '@/components/FlowMoneyLogo';
import { ArrowLeft, LogOut } from 'lucide-react';

export default function Analytics() {
  return (
    <div className="min-h-screen bg-white">
      <header className="sticky top-0 bg-white border-b border-border px-4 py-4 sm:px-6 z-50">
        <div className="flex items-center justify-between max-w-5xl mx-auto">
          <div className="flex items-center gap-4">
            <Link to="/dashboard" className="p-2 hover:bg-muted rounded-lg transition-colors">
              <ArrowLeft className="w-5 h-5 text-foreground" />
            </Link>
            <FlowMoneyLogo size="sm" showText={true} />
          </div>
          <Link to="/login" className="p-2 hover:bg-muted rounded-lg transition-colors" title="Logout">
            <LogOut className="w-5 h-5 text-foreground" strokeWidth={1.8} />
          </Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
        <div className="text-center">
          <h1 className="text-3xl font-700 text-foreground mb-2">Analytics</h1>
          <p className="text-muted-foreground mb-8">
            Detailed charts with white surfaces, clean line charts, muted color pie charts, and modern financial reporting style.
          </p>
          <div className="bg-card border border-border rounded-2xl p-12">
            <p className="text-sm text-muted-foreground mb-4">Placeholder - Coming soon</p>
            <Link
              to="/dashboard"
              className="inline-block bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors font-500"
            >
              Back to Dashboard
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}

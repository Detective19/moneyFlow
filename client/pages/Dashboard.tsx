import { useState } from 'react';
import { Link } from 'react-router-dom';
import FlowMoneyLogo from '@/components/FlowMoneyLogo';
import { Plus, TrendingUp, TrendingDown, Target, Settings, BarChart3, Wallet, LogOut } from 'lucide-react';
import { LineChart, Line, PieChart, Pie, Cell, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

const lineChartData = [
  { name: 'Jan', value: 2400 },
  { name: 'Feb', value: 1398 },
  { name: 'Mar', value: 9800 },
  { name: 'Apr', value: 3908 },
  { name: 'May', value: 4800 },
  { name: 'Jun', value: 3800 },
];

const pieChartData = [
  { name: 'Food', value: 35 },
  { name: 'Transport', value: 20 },
  { name: 'Entertainment', value: 15 },
  { name: 'Utilities', value: 30 },
];

const pieColors = ['#3FA66B', '#787878', '#FAFAFA', '#D4D4D4'];

const recentTransactions = [
  { id: 1, name: 'Grocery Store', amount: -85.50, category: 'Food', date: 'Today' },
  { id: 2, name: 'Salary Deposit', amount: 3500, category: 'Income', date: 'Yesterday' },
  { id: 3, name: 'Gas Station', amount: -45.00, category: 'Transport', date: '2 days ago' },
  { id: 4, name: 'Coffee Shop', amount: -12.50, category: 'Food', date: '3 days ago' },
  { id: 5, name: 'Netflix', amount: -15.99, category: 'Entertainment', date: '1 week ago' },
];

export default function Dashboard() {
  const [greeting] = useState('Good morning');

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 bg-white border-b border-border px-4 py-3 sm:px-6 z-50">
        <div className="flex items-center justify-between max-w-5xl mx-auto">
          <FlowMoneyLogo size="sm" showText={true} />
          <div className="flex items-center gap-1">
            <Link
              to="/add-transaction"
              className="p-2 hover:bg-muted rounded-lg transition-colors duration-200"
              title="Add transaction"
            >
              <Plus className="w-5 h-5 text-primary" strokeWidth={2} />
            </Link>
            <Link
              to="/profile"
              className="p-2 hover:bg-muted rounded-lg transition-colors duration-200"
              title="Profile"
            >
              <Settings className="w-5 h-5 text-foreground" strokeWidth={1.8} />
            </Link>
            <Link
              to="/login"
              className="p-2 hover:bg-muted rounded-lg transition-colors duration-200"
              title="Logout"
            >
              <LogOut className="w-5 h-5 text-foreground" strokeWidth={1.8} />
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
        {/* Greeting */}
        <div className="mb-10">
          <p className="text-sm font-400 text-muted-foreground mb-2">{greeting}, Sarah</p>
          <h1 className="text-4xl font-700 text-foreground tracking-tight">Welcome back</h1>
        </div>

        {/* Balance Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">
          {/* Total Balance */}
          <div className="bg-card border border-border rounded-2xl p-7 hover:shadow-sm transition-shadow duration-200">
            <p className="text-xs font-500 text-muted-foreground uppercase tracking-wider mb-3">
              Total Balance
            </p>
            <h2 className="text-3xl font-700 text-foreground mb-1">$12,485.50</h2>
            <p className="text-xs font-400 text-muted-foreground">
              +2.5% from last month
            </p>
          </div>

          {/* Income */}
          <div className="bg-card border border-border rounded-2xl p-7 hover:shadow-sm transition-shadow duration-200">
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-500 text-muted-foreground uppercase tracking-wider">
                Income
              </p>
              <TrendingUp className="w-4 h-4 text-primary" strokeWidth={2.5} />
            </div>
            <h2 className="text-2xl font-700 text-primary mb-1">$3,500</h2>
            <p className="text-xs font-400 text-muted-foreground">
              This month
            </p>
          </div>

          {/* Expenses */}
          <div className="bg-card border border-border rounded-2xl p-7 hover:shadow-sm transition-shadow duration-200">
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-500 text-muted-foreground uppercase tracking-wider">
                Expenses
              </p>
              <TrendingDown className="w-4 h-4 text-destructive" strokeWidth={2.5} />
            </div>
            <h2 className="text-2xl font-700 text-destructive mb-1">$1,250.85</h2>
            <p className="text-xs font-400 text-muted-foreground">
              This month
            </p>
          </div>
        </div>

        {/* Savings Card */}
        <div className="bg-card border border-border rounded-2xl p-7 mb-10 hover:shadow-sm transition-shadow duration-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-500 text-muted-foreground uppercase tracking-wider mb-2">Monthly Savings</p>
              <h3 className="text-3xl font-700 text-primary">$2,249.15</h3>
            </div>
            <Wallet className="w-10 h-10 text-primary opacity-15" strokeWidth={1.5} />
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
          {/* Spending Trend Chart */}
          <div className="bg-card border border-border rounded-2xl p-7 hover:shadow-sm transition-shadow duration-200">
            <h3 className="text-base font-600 text-foreground mb-7">Spending Trend</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={lineChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E5" />
                <XAxis
                  dataKey="name"
                  stroke="#787878"
                  style={{ fontSize: '12px' }}
                />
                <YAxis
                  stroke="#787878"
                  style={{ fontSize: '12px' }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E5E5E5',
                    borderRadius: '8px',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#3FA66B"
                  strokeWidth={2}
                  dot={false}
                  isAnimationActive={true}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Category Breakdown */}
          <div className="bg-card border border-border rounded-2xl p-7 hover:shadow-sm transition-shadow duration-200">
            <h3 className="text-base font-600 text-foreground mb-7">Spending by Category</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={pieChartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {pieChartData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={pieColors[index % pieColors.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E5E5E5',
                    borderRadius: '8px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-6 grid grid-cols-2 gap-3">
              {pieChartData.map((item, index) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: pieColors[index] }}
                  />
                  <span className="text-xs font-400 text-muted-foreground">
                    {item.name} {item.value}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-card border border-border rounded-2xl p-7 mb-10 hover:shadow-sm transition-shadow duration-200">
          <div className="flex items-center justify-between mb-7">
            <h3 className="text-base font-600 text-foreground">Recent Activity</h3>
            <Link
              to="/analytics"
              className="text-xs font-600 text-primary hover:text-primary/80 transition-colors"
            >
              View all
            </Link>
          </div>

          <div className="space-y-4">
            {recentTransactions.map((transaction) => (
              <div
                key={transaction.id}
                className="flex items-center justify-between pb-4 border-b border-border last:border-0 last:pb-0"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                    <Wallet className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-sm font-500 text-foreground">{transaction.name}</p>
                    <p className="text-xs font-400 text-muted-foreground">{transaction.date}</p>
                  </div>
                </div>
                <span
                  className={`text-sm font-600 ${
                    transaction.amount > 0
                      ? 'text-primary'
                      : 'text-foreground'
                  }`}
                >
                  {transaction.amount > 0 ? '+' : ''}${Math.abs(transaction.amount).toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Navigation Actions */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pb-4">
          <Link
            to="/add-transaction"
            className="bg-primary text-white rounded-xl p-5 text-center hover:bg-primary/90 transition-all duration-200 active:scale-95"
          >
            <Plus className="w-5 h-5 mx-auto mb-2" strokeWidth={2} />
            <p className="text-xs font-600">Add</p>
          </Link>
          <Link
            to="/analytics"
            className="bg-card border border-border rounded-xl p-5 text-center hover:bg-muted transition-all duration-200 active:scale-95"
          >
            <BarChart3 className="w-5 h-5 mx-auto mb-2 text-foreground" strokeWidth={1.5} />
            <p className="text-xs font-600 text-foreground">Analytics</p>
          </Link>
          <Link
            to="/goals"
            className="bg-card border border-border rounded-xl p-5 text-center hover:bg-muted transition-all duration-200 active:scale-95"
          >
            <Target className="w-5 h-5 mx-auto mb-2 text-foreground" strokeWidth={1.5} />
            <p className="text-xs font-600 text-foreground">Goals</p>
          </Link>
          <Link
            to="/profile"
            className="bg-card border border-border rounded-xl p-5 text-center hover:bg-muted transition-all duration-200 active:scale-95"
          >
            <Settings className="w-5 h-5 mx-auto mb-2 text-foreground" strokeWidth={1.5} />
            <p className="text-xs font-600 text-foreground">Profile</p>
          </Link>
        </div>
      </main>
    </div>
  );
}

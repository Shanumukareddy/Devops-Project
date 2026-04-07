import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { BackButton } from '@/components/layout/BackButton';
import { DashboardCard } from '@/components/dashboard/DashboardCards';
import { useAuth } from '@/contexts/AuthContext';
import { useState, useEffect } from 'react';
import { Save, Lock, Moon, Sun } from 'lucide-react';
import { Switch } from '@/components/ui/switch';

const SettingsPage = () => {
  const { user } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [saved, setSaved] = useState(false);
  const [darkMode, setDarkMode] = useState(() => document.documentElement.classList.contains('dark'));

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <DashboardLayout>
      <BackButton />
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground">Settings</h1>
        <p className="text-muted-foreground text-sm mt-1">Manage your profile and preferences</p>
      </div>

      <div className="max-w-2xl space-y-6">
        {user?.role === 'student' && (
          <div className="bg-primary/5 border border-primary/20 rounded-lg p-3 flex items-start gap-2">
            <Lock className="w-4 h-4 text-primary mt-0.5 shrink-0" />
            <p className="text-xs text-primary">Only you can edit your personal information. Teachers can only view your academic data.</p>
          </div>
        )}

        <DashboardCard title="Appearance">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {darkMode ? <Moon className="w-5 h-5 text-muted-foreground" /> : <Sun className="w-5 h-5 text-warning" />}
              <div>
                <p className="text-sm font-medium text-foreground">Dark Mode</p>
                <p className="text-xs text-muted-foreground">Switch between light and dark themes</p>
              </div>
            </div>
            <Switch checked={darkMode} onCheckedChange={setDarkMode} />
          </div>
        </DashboardCard>

        <DashboardCard title="Profile Information">
          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label className="text-sm font-medium text-foreground block mb-1.5">Full Name</label>
              <input
                value={name} onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg bg-secondary border border-border text-foreground text-sm outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground block mb-1.5">Email</label>
              <input
                value={email} onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg bg-secondary border border-border text-foreground text-sm outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground block mb-1.5">Role</label>
              <input
                value={user?.role || ''} disabled
                className="w-full px-4 py-2.5 rounded-lg bg-secondary/50 border border-border text-muted-foreground text-sm capitalize cursor-not-allowed"
              />
            </div>
            <button
              type="submit"
              className="flex items-center gap-2 px-6 py-2.5 rounded-lg gradient-primary text-sm font-semibold shadow-md"
              style={{ color: 'hsl(0,0%,100%)' }}
            >
              <Save className="w-4 h-4" />
              {saved ? 'Saved!' : 'Save Changes'}
            </button>
          </form>
        </DashboardCard>
      </div>
    </DashboardLayout>
  );
};

export default SettingsPage;

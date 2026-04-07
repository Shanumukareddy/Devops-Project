import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { GraduationCap, Eye, EyeOff } from 'lucide-react';
import type { UserRole } from '@/contexts/AuthContext';

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('student');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setError('');

  try {
    await login(
      email || (role === 'teacher' ? 'teacher@school.com' : 'student@school.com'),
      password,
      role
    );

    navigate('/dashboard');

  } catch (err: any) {
    setError(err);
  }
};

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full opacity-10 bg-primary blur-[120px]" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full opacity-10 bg-accent blur-[100px]" />
      </div>

      <div className="w-full max-w-md relative">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl gradient-primary shadow-card-lg glow-primary mb-4">
            <GraduationCap className="w-8 h-8" style={{ color: 'hsl(0,0%,100%)' }} />
          </div>
          <h1 className="text-2xl font-bold font-display text-foreground">Welcome to EduPulse</h1>
          <p className="text-muted-foreground text-sm mt-1">Student Management System</p>
        </div>

        {/* Card */}
        <div className="glass-card rounded-2xl p-8">
          {/* Role toggle */}
          <div className="flex rounded-lg bg-secondary p-1 mb-6">
            {(['student', 'teacher'] as UserRole[]).map((r) => (
              <button
                key={r}
                onClick={() => setRole(r)}
                className={`flex-1 py-2.5 rounded-md text-sm font-medium transition-all capitalize ${
                  role === r
                    ? 'bg-card shadow-sm text-foreground'
                    : 'text-muted-foreground'
                }`}
              >
                {r}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm font-medium text-foreground block mb-1.5">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={role === 'teacher' ? 'teacher@school.com' : 'student@school.com'}
                className="w-full px-4 py-2.5 rounded-lg bg-secondary border border-border text-foreground text-sm outline-none focus:ring-2 focus:ring-primary/30 transition-all"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-foreground block mb-1.5">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter any password"
                  className="w-full px-4 py-2.5 rounded-lg bg-secondary border border-border text-foreground text-sm outline-none focus:ring-2 focus:ring-primary/30 transition-all pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <p className="text-sm text-destructive">{error}</p>
            )}

            <button
              type="submit"
              className="w-full py-2.5 rounded-lg gradient-primary text-sm font-semibold shadow-md hover:shadow-lg transition-all duration-200"
              style={{ color: 'hsl(0,0%,100%)' }}
            >
              Sign In as {role === 'teacher' ? 'Teacher' : 'Student'}
            </button>
          </form>

          <p className="text-xs text-muted-foreground text-center mt-4">
            Demo: Use any email/password. Select your role above.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;

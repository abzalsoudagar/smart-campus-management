import * as React from 'react';
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'
import { toast } from 'react-hot-toast'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Mail, Lock, User as UserIcon } from 'lucide-react'
import { cn } from '@/utils'

const schema = z.object({
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type LoginForm = z.infer<typeof schema>;

const DEV_CREDENTIALS = [
  { email: 'student01@gmu.edu', password: 'student123', role: 'Student', label: 'Arjun Rao (Student)' },
  { email: 'dr.sharma@gmu.edu', password: 'faculty123', role: 'Faculty', label: 'Dr. Anita Sharma (Faculty)' },
  { email: 'admin@gmu.edu', password: 'admin123', role: 'Administrator', label: 'Admin User (Admin)' },
];

export function LoginPage() {
  const navigate = useNavigate();
  const { login, isLoading } = useAuth();
  const {
    register,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: LoginForm) => {
    try {
      await login(data.email, data.password);
      toast.success('Welcome back!');
      navigate('/dashboard', { replace: true });
    } catch (error: any) {
      toast.error(error?.message || 'Login failed. Please try again.');
    }
  };

  const quickLogin = (email: string, password: string) => {
    setValue('email', email);
    setValue('password', password);
    login(email, password).then(() => {
      toast.success('Welcome back!');
      navigate('/dashboard', { replace: true });
    }).catch((err: any) => toast.error(err?.message || 'Login failed'));
  };

  return (
    <div className="min-h-screen bg-ink-bg flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="mb-8 flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-brand-300/10 border border-brand-300/20 flex items-center justify-center text-brand-300 font-bold text-xs tracking-wider">
            GM
          </div>
          <span className="text-2xl font-bold text-ink-text tracking-tight">Smart Campus Management</span>
        </div>

        <div className="bg-ink-card border border-ink-border rounded-2xl soft-shadow-lg p-8">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2 pl-3">
                <Mail className="w-4 h-4 text-ink-textMuted" />
                <Input
                  {...register('email')}
                  type="email"
                  placeholder="name@gmu.edu"
                  className="pl-9"
                  error={!!errors.email}
                />
              </div>
              {errors.email && <p className="pl-3 text-xs text-danger">{errors.email.message}</p>}
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2 pl-3">
                <Lock className="w-4 h-4 text-ink-textMuted" />
                <Input
                  {...register('password')}
                  type="password"
                  placeholder="ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢"
                  className="pl-9"
                  error={!!errors.password}
                />
              </div>
              {errors.password && <p className="pl-3 text-xs text-danger">{errors.password.message}</p>}
            </div>
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm text-ink-textMuted cursor-pointer">
                <input type="checkbox" className="rounded border-ink-border text-brand-300 focus:ring-brand-500" />
                Remember me
              </label>
              <a href="/forgot-password" className="text-sm text-brand-300 hover:underline">
                Forgot password?
              </a>
            </div>
            <Button type="submit" variant="brand" className="w-full" disabled={isLoading}>
              {isLoading ? 'Signing in...' : 'Sign in'}
            </Button>
          </form>

          <div className="mt-8 border-t border-ink-border pt-6">
            <p className="text-center text-xs text-ink-textMuted mb-4">
              Or continue with demo account
            </p>
            <div className="space-y-2">
              {DEV_CREDENTIALS.map((c) => (
                <button
                  key={c.email}
                  onClick={() => quickLogin(c.email, c.password)}
                  className="w-full flex items-center justify-between px-3 py-2.5 text-sm text-ink-text bg-ink-surface border border-ink-border rounded-lg hover:bg-brand-500/10 hover:text-brand-300 transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <UserIcon className="w-4 h-4 text-ink-textMuted" />
                    {c.label}
                  </span>
                  <span className="text-xs text-ink-textDim">{c.role}</span>
                </button>
              ))}
            </div>
          </div>

          <p className="mt-8 text-center text-xs text-ink-textDim">
            GM University, Davangere &mdash; AI-Powered University Management Ecosystem
          </p>
        </div>
      </div>
    </div>
  );
}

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
  full_name: z.string().min(2, 'Full name is required'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  role: z.enum(['student', 'faculty', 'admin']),
});

type RegisterForm = z.infer<typeof schema>;

const ROLE_OPTIONS = [
  { value: 'student', label: 'Student', icon: UserIcon },
  { value: 'faculty', label: 'Faculty Member', icon: null as any },
  { value: 'admin', label: 'Administrator', icon: null as any },
];

export function RegisterPage() {
  const navigate = useNavigate();
  const { register, isLoading } = useAuth();
  const {
    register: reg,
    setValue,
    getValues,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterForm>({ resolver: zodResolver(schema), defaultValues: { role: 'student' } });

  const onSubmit = async (data: RegisterForm) => {
    try {
      await register(data);
      toast.success('Account created successfully!');
      navigate('/dashboard', { replace: true });
    } catch (error: any) {
      toast.error(error?.message || 'Registration failed. Please try again.');
    }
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
                <UserIcon className="w-4 h-4 text-ink-textMuted" />
                <Input
                  {...reg('full_name')}
                  placeholder="Full name"
                  className="pl-9"
                  error={!!errors.full_name}
                />
              </div>
              {errors.full_name && <p className="pl-3 text-xs text-danger">{errors.full_name.message}</p>}
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2 pl-3">
                <Mail className="w-4 h-4 text-ink-textMuted" />
                <Input
                  {...reg('email')}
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
                  {...reg('password')}
                  type="password"
                  placeholder="ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢"
                  className="pl-9"
                  error={!!errors.password}
                />
              </div>
              {errors.password && <p className="pl-3 text-xs text-danger">{errors.password.message}</p>}
            </div>
            <div className="space-y-2">
              <label className="label">Account type</label>
              <div className="grid grid-cols-3 gap-2">
                {ROLE_OPTIONS.map((r) => (
                  <button
                    key={r.value}
                    type="button"
                    onClick={() => setValue('role', r.value as any)}
                    className={cn(
                      'px-3 py-2.5 rounded-lg text-sm font-medium border transition-colors',
                      (getValues?.() as any)?.role === r.value
                        ? 'bg-brand-500/10 border-brand-500 text-brand-300'
                        : 'bg-ink-surface border-ink-border text-ink-textMuted hover:bg-ink-surface/50 hover:text-ink-text',
                    )}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
              {errors.role && <p className="text-xs text-danger">{errors.role.message}</p>}
            </div>
            <Button type="submit" variant="brand" className="w-full" disabled={isLoading}>
              {isLoading ? 'Creating account...' : 'Create account'}
            </Button>
          </form>

          <p className="mt-8 text-center text-xs text-ink-textDim">
            GM University, Davangere &mdash; AI-Powered University Management Ecosystem
          </p>
        </div>
      </div>
    </div>
  );
}

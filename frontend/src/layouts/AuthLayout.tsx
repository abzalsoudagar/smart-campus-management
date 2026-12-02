import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap } from 'lucide-react';
import { cn } from '../utils/helpers';

interface AuthLayoutProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
}

export function AuthLayout({ children, title, subtitle }: AuthLayoutProps) {
  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Left side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary-600 to-primary-800 p-12 flex-col justify-between">
        <div>
          <Link to="/" className="flex items-center gap-2" aria-label="Go to Dashboard">
            <GraduationCap className="w-10 h-10 text-white" />
            <span className="font-bold text-2xl text-white">GMU Campus</span>
          </Link>
        </div>
        
        <div className="text-white">
          <h1 className="text-4xl lg:text-5xl font-bold mb-4">{title || 'Smart Campus Management'}</h1>
          <p className="text-lg lg:text-xl text-primary-100 max-w-md">
            {subtitle || 'AI-powered campus management system for GM University, Davangere'}
          </p>
        </div>
        
        <div className="flex items-center gap-4 text-primary-200 text-sm">
          <span>🏛️ GM University, Davangere</span>
          <span>•</span>
          <span>B.Tech ECE PBL Project</span>
        </div>
      </div>

      {/* Right side - Form */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-md">
          {children}
        </div>
      </div>
    </div>
  );
}
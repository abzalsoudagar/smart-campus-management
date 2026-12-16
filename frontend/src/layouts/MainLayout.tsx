import { cn } from '@/utils'
import * as React from 'react';
import { Outlet, useLocation } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { Header } from './Header'
import { useAuth } from '@/contexts/AuthContext'

interface MainLayoutProps {
  children?: React.ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  const { user } = useAuth();
  const location = useLocation();
  const [isCollapsed, setIsCollapsed] = React.useState(false);
  const role = user?.role || 'student';
  const isAuthPage = location.pathname.startsWith('/login') || location.pathname.startsWith('/register');

  return (
    <div className="min-h-screen bg-ink-bg text-ink-text">
      {!isAuthPage && (
        <>
          <Sidebar
            role={role}
            isCollapsed={isCollapsed}
            setIsCollapsed={setIsCollapsed}
            userName={user?.full_name}
            userRole={role}
          />
          <Header onMenuToggle={() => setIsCollapsed(!isCollapsed)} isCollapsed={isCollapsed} />
          <div className={cn('flex-1 pt-14', isCollapsed ? 'pl-16' : 'pl-64')}>
            <Outlet context={role} />
          </div>
        </>
      )}
      {isAuthPage && <Outlet />}
    </div>
  );
}

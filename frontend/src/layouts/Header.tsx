import { SearchBar } from '@/components/shared'
import * as React from 'react';
import { useNavigate } from 'react-router-dom'
import { Search, Menu, Bell, HelpCircle } from 'lucide-react'
import { ThemeToggle } from '@/components/shared/ThemeToggle'
import { ProfileMenu } from '@/components/shared/ProfileMenu'
import { NotificationPanel } from '@/components/shared/NotificationPanel'
import { useTheme } from '@/contexts/ThemeContext'
import { cn } from '@/utils'

interface HeaderProps {
  onMenuToggle: () => void;
  isCollapsed: boolean;
  showSearch?: boolean;
}

export function Header({ onMenuToggle, isCollapsed, showSearch = true }: HeaderProps) {
  const navigate = useNavigate();
  const { toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-30 h-14 border-b border-ink-border bg-ink-bg/80 backdrop-blur-md">
      <div className="flex items-center justify-between h-full px-4">
        <div className="flex items-center gap-3">
          <button
            onClick={onMenuToggle}
            className="p-2 text-ink-textMuted hover:text-brand-300 rounded-lg hover:bg-ink-surface transition-colors md:hidden"
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>
          {/* Only show logo in header when sidebar is collapsed (hidden) */}
          {isCollapsed && (
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-brand-300/10 border border-brand-300/20 flex items-center justify-center text-brand-300 font-bold text-xs tracking-wider">
                GM
              </div>
              <span className="font-bold text-ink-text text-sm tracking-tight">Smart Campus Management</span>
            </div>
          )}
        </div>

        <div className="flex-1 max-w-xl mx-4 hidden sm:block">
          <SearchBar placeholder="Search students, courses, events..." value="" onChange={() => {}} />
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle className="hidden sm:block" />
          <NotificationPanel />
          <ProfileMenu />
        </div>
      </div>
    </header>
  );
}
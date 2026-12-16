import * as React from 'react';
import { User as UserIcon, LogOut, Settings as SettingsIcon } from 'lucide-react';
import { Dropdown, DropdownItem } from '@/components/ui/Dropdown';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/utils';

interface ProfileMenuProps {
  className?: string;
}

export function ProfileMenu({ className }: ProfileMenuProps) {
  const { user, logout } = useAuth();
  return (
    <Dropdown
      trigger={<div className="flex items-center gap-2 pl-2">
        <div className="w-8 h-8 rounded-full bg-brand-500/10 border border-brand-500/20 flex items-center justify-center text-brand-300 font-medium text-xs">
          {user?.full_name ? user.full_name.split(' ').map((n) => n[0]).join('') : 'U'}
        </div>
        <span className="hidden sm:block text-sm font-medium text-ink-text">{user?.full_name}</span>
      </div>}
    >
      <DropdownItem onClick={() => {}}>Profile</DropdownItem>
      <DropdownItem onClick={() => {}}>Settings</DropdownItem>
      <div className="border-t border-ink-border my-1" />
      <DropdownItem destructive onClick={logout}>Log out</DropdownItem>
    </Dropdown>
  );
}

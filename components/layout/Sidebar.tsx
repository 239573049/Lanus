'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  MessageSquare,
  Palette,
  Github,
  Settings,
  LogOut,
  User,
} from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';

interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  href?: string;
}

export const Sidebar = () => {
  const pathname = usePathname();
  const [isLoggedIn] = [false]; // TODO: Connect to auth store

  const mainNavItems: NavItem[] = [
    {
      id: 'chat',
      label: 'Chat',
      icon: <MessageSquare className="h-5 w-5" />,
      href: '/chat',
    },
    {
      id: 'draw',
      label: 'Draw',
      icon: <Palette className="h-5 w-5" />,
      href: '/draw',
    },
  ];

  const isActive = (href?: string) => {
    if (!href) return false;
    return pathname.startsWith(href);
  };

  return (
    <aside className="flex flex-col h-screen w-16 bg-background border-r border-border/40 fixed left-0 top-0 z-50">
      {/* Logo / User Avatar with Popover */}
      <div className="flex items-center justify-center h-16">
        <Popover>
          <PopoverTrigger asChild>
            <button className="h-8 w-8 cursor-pointer hover:opacity-80 transition-opacity rounded-lg overflow-hidden">
              <Image
                src="https://routin.ai/logo.png"
                alt="Lanus Logo"
                width={32}
                height={32}
                className="w-full h-full object-cover"
              />
            </button>
          </PopoverTrigger>
          <PopoverContent side="right" align="start" className="w-64">
            {/* User Info */}
            {isLoggedIn ? (
              <>
                <div className="flex items-center gap-3 mb-4">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className="bg-primary text-primary-foreground font-bold">
                      L
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold truncate">User Name</p>
                    <p className="text-xs text-muted-foreground truncate">user@example.com</p>
                  </div>
                </div>
                <Separator className="mb-2" />
                <div className="space-y-1">
                  <Button variant="ghost" size="sm" className="w-full justify-start">
                    <User className="h-4 w-4 mr-2" />
                    Profile
                  </Button>
                  <Button variant="ghost" size="sm" className="w-full justify-start">
                    <Settings className="h-4 w-4 mr-2" />
                    Settings
                  </Button>
                  <Separator className="my-2" />
                  <Button variant="ghost" size="sm" className="w-full justify-start text-destructive hover:text-destructive">
                    <LogOut className="h-4 w-4 mr-2" />
                    Logout
                  </Button>
                </div>
              </>
            ) : (
              <>
                <p className="text-sm font-semibold mb-3">Not Logged In</p>
                <Link href="/(auth)/login">
                  <Button size="sm" className="w-full">
                    Sign In
                  </Button>
                </Link>
                <Separator className="my-3" />
                <Button variant="ghost" size="sm" className="w-full justify-start">
                  <Settings className="h-4 w-4 mr-2" />
                  Settings
                </Button>
              </>
            )}
          </PopoverContent>
        </Popover>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 space-y-2 flex flex-col items-center">
        {mainNavItems.map((item) => (
          <Link
            key={item.id}
            href={item.href || '#'}
            className={cn(
              'flex items-center justify-center p-3 rounded-lg transition-colors',
              'text-sm font-medium w-12 h-12',
              isActive(item.href)
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
            )}
            title={item.label}
          >
            {item.icon}
          </Link>
        ))}
      </nav>

      {/* Bottom Actions */}
      <div className="py-4 flex flex-col items-center">
        {/* GitHub */}
        <a
          href="https://github.com/AIDotNet"
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            'flex items-center justify-center p-3 rounded-lg transition-colors',
            'hover:bg-secondary text-sm font-medium',
            'text-muted-foreground hover:text-foreground w-12 h-12'
          )}
          title="GitHub"
        >
          <Github className="h-5 w-5" />
        </a>
      </div>
    </aside>
  );
};

'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Home, Compass, Camera, Bell, User, LogOut, Menu } from 'lucide-react';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import { useAuthStore } from '@/store';
import { useToast } from '@/components/ui/Toast';

const navItems = [
  { href: '/feed', label: 'Home', icon: Home },
  { href: '/explore', label: 'Explore', icon: Compass },
  { href: '/scan', label: 'Scan', icon: Camera },
  { href: '/notifications', label: 'Alerts', icon: Bell },
  { href: '/profile', label: 'Profile', icon: User },
];

export default function MainLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, isAuthenticated, logout, loadUser } = useAuthStore();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (isAuthenticated && !user) {
      loadUser();
    }
    setIsLoading(false);
  }, [isAuthenticated, user, loadUser]);

  const handleLogout = async () => {
    try {
      await logout();
      toast('Logged out successfully', 'success');
      router.push('/login');
    } catch {
      toast('Failed to logout', 'error');
    }
  };

  return (
    <div className="min-h-screen bg-light">
      {/* Top Nav - Desktop */}
      <header className="hidden md:block fixed top-0 left-0 right-0 bg-white border-b border-gray-100 z-50">
        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link href="/feed" className="text-2xl font-bold">
            <span className="text-coral">KTC</span>
          </Link>

          <div className="flex items-center gap-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-1.5 text-sm font-medium transition-colors',
                  pathname === item.href ? 'text-coral' : 'text-dark/60 hover:text-dark'
                )}
              >
                <item.icon className="h-5 w-5" />
                <span>{item.label}</span>
              </Link>
            ))}
            {isLoading ? (
              <div className="h-8 w-20 bg-gray-100 rounded animate-pulse" />
            ) : isAuthenticated && user ? (
              <div className="flex items-center gap-3">
                <Link href="/profile" className="flex items-center gap-2 text-sm font-medium text-dark/80 hover:text-dark">
                  <span className="font-mono">{user?.display_name || 'Account'}</span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1.5 text-sm font-medium text-coral hover:text-coral/80 transition-colors"
                  title="Logout"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            ) : null}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="md:pt-14 pb-20 md:pb-4">{children}</main>

      {/* Bottom Nav - Mobile */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 z-50">
        <div className="flex items-center justify-around h-16">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex flex-col items-center gap-0.5 py-2 px-3',
                  isActive ? 'text-coral' : 'text-dark/50'
                )}
              >
                <Icon className={cn('h-6 w-6', isActive && 'text-coral')} />
                <span className="text-[10px]">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
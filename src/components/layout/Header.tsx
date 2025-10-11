"use client";

import Link from 'next/link';
import { GraduationCap, Heart } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { useFavorites } from '@/hooks/use-favorites';
import { Badge } from '../ui/badge';

export function Header() {
  const pathname = usePathname();
  const { favoriteIds } = useFavorites();

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/favorites', label: 'Favorites', badge: favoriteIds.length > 0 ? favoriteIds.length : null },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center px-4">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <GraduationCap className="h-7 w-7 text-primary" />
          <span className="font-headline text-2xl font-bold text-primary">UniCompass</span>
        </Link>
        <nav className="flex flex-1 items-center space-x-6 text-sm font-medium">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'transition-colors hover:text-primary relative',
                pathname === link.href ? 'text-primary' : 'text-foreground/60'
              )}
            >
              {link.label}
              {link.badge && (
                <Badge variant="destructive" className="absolute -top-2 -right-4 h-5 w-5 justify-center p-0">{link.badge}</Badge>
              )}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

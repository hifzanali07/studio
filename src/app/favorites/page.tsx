"use client";

import { useFavorites } from '@/hooks/use-favorites';
import { universities } from '@/lib/data';
import UniversityCard from '@/components/UniversityCard';
import { Heart } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { AnimatePresence, motion } from 'framer-motion';

export default function FavoritesPage() {
  const { favoriteIds } = useFavorites();
  const favoriteUniversities = universities.filter(uni => favoriteIds.includes(uni.id));

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="font-headline text-4xl font-bold tracking-tight text-primary sm:text-5xl">Your Favorites</h1>
        <p className="mt-4 text-lg text-foreground/80">A collection of universities you're interested in.</p>
      </motion.div>

      {favoriteUniversities.length > 0 ? (
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence>
            {favoriteUniversities.map((uni, index) => (
              <motion.div
                key={uni.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <UniversityCard university={uni} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <div className="mt-16 flex flex-col items-center justify-center text-center">
          <Heart className="h-16 w-16 text-muted-foreground/50" />
          <h2 className="mt-6 text-2xl font-semibold">No favorites yet</h2>
          <p className="mt-2 text-muted-foreground">
            Start exploring and add universities to your list.
          </p>
          <Button asChild className="mt-6">
            <Link href="/">Explore Universities</Link>
          </Button>
        </div>
      )}
    </div>
  );
}

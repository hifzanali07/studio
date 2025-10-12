"use client";

import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { universities, locations, programCategories } from '@/lib/data';
import UniversityCard from '@/components/UniversityCard';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { GraduationCap, MapPin, Search, X } from 'lucide-react';
import { useDebounce } from 'use-debounce';
import { AnimatePresence, motion } from 'framer-motion';
import { useAuth } from '@/firebase';
import { initiateAnonymousSignIn } from '@/firebase/non-blocking-login';

export default function Home() {
  const searchParams = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(searchParams.get('q') || '');
  const [location, setLocation] = useState('');
  const [program, setProgram] = useState('');

  const [debouncedSearchTerm] = useDebounce(searchTerm, 300);

  const auth = useAuth();
  useEffect(() => {
    if (auth) {
      initiateAnonymousSignIn(auth);
    }
  }, [auth]);

  const filteredUniversities = useMemo(() => {
    return universities.filter((uni) => {
      const matchesSearch = debouncedSearchTerm
        ? uni.name.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
          uni.description.toLowerCase().includes(debouncedSearchTerm.toLowerCase())
        : true;
      const matchesLocation = location ? uni.location === location : true;
      const matchesProgram = program ? uni.programs.some(p => p.toLowerCase().includes(program.toLowerCase())) : true;
      return matchesSearch && matchesLocation && matchesProgram;
    });
  }, [debouncedSearchTerm, location, program]);

  const resetFilters = () => {
    setSearchTerm('');
    setLocation('');
    setProgram('');
  };

  const hasFilters = Boolean(searchTerm || location || program);

  return (
    <div className="space-y-10">
      <section className="bg-card py-16 sm:py-20 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="font-headline text-4xl font-bold tracking-tight text-primary sm:text-5xl md:text-6xl">
              Find Your Future
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/80 sm:text-xl">
              Discover and compare thousands of universities to find the perfect one for you.
            </p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-8 max-w-4xl mx-auto"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 rounded-lg shadow-lg bg-background border">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input
                        type="text"
                        placeholder="Search by university name..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 h-12 text-base"
                    />
                </div>
                <div>
                  <Select value={location} onValueChange={(value) => setLocation(value === 'all' ? '' : value)}>
                    <SelectTrigger className="h-12 text-base">
                      <MapPin className="h-5 w-5 text-muted-foreground mr-2"/>
                      <SelectValue placeholder="All Locations" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Locations</SelectItem>
                      {locations.map((loc) => (
                        <SelectItem key={loc} value={loc}>{loc}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Select value={program} onValueChange={(value) => setProgram(value === 'all' ? '' : value)}>
                    <SelectTrigger className="h-12 text-base">
                      <GraduationCap className="h-5 w-5 text-muted-foreground mr-2"/>
                      <SelectValue placeholder="All Programs" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Programs</SelectItem>
                      {programCategories.map((prog) => (
                        <SelectItem key={prog} value={prog}>{prog}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
            </div>
            {hasFilters && (
              <div className="mt-4 flex justify-center">
                <Button variant="ghost" onClick={resetFilters}>
                  <X className="mr-2 h-4 w-4" />
                  Clear Filters
                </Button>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence>
            {filteredUniversities.map((uni, index) => (
              <motion.div
                key={uni.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <UniversityCard university={uni} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredUniversities.length === 0 && (
          <div className="text-center py-16">
            <p className="text-lg text-muted-foreground">No universities found matching your criteria.</p>
          </div>
        )}
      </section>
    </div>
  );
}

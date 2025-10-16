
import { Suspense } from 'react';
import HomePageContent from '@/components/HomePageContent';
import { Skeleton } from '@/components/ui/skeleton';

function HomePageSkeleton() {
  return (
    <div className="space-y-10">
      <section className="bg-card py-16 sm:py-20 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <Skeleton className="h-12 w-2/3 mx-auto" />
          <Skeleton className="h-6 w-1/2 mx-auto mt-4" />
          <div className="mt-8 max-w-4xl mx-auto p-4 rounded-lg shadow-lg bg-background border">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
              </div>
          </div>
        </div>
      </section>
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="space-y-2">
              <Skeleton className="h-48 w-full" />
              <Skeleton className="h-6 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}


export default function Home() {
  return (
    <Suspense fallback={<HomePageSkeleton />}>
      <HomePageContent />
    </Suspense>
  );
}

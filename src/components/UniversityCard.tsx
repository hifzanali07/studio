import Link from 'next/link';
import Image from 'next/image';
import { University } from '@/lib/types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, Star } from 'lucide-react';
import FavoriteButton from './FavoriteButton';
import placeholderData from '@/lib/placeholder-images.json';

interface UniversityCardProps {
  university: University;
}

export default function UniversityCard({ university }: UniversityCardProps) {
  const universityImage = placeholderData.placeholderImages.find(img => img.id === university.imageId);
  
  return (
    <Link href={`/universities/${university.slug}`} className="group block">
      <Card className="h-full overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col">
        <div className="relative h-48 w-full">
          {universityImage && (
            <Image
              src={universityImage.imageUrl}
              alt={`Campus of ${university.name}`}
              data-ai-hint={universityImage.imageHint}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          )}
           <div className="absolute top-2 right-2">
            <FavoriteButton universityId={university.id} className="bg-white/70 hover:bg-white backdrop-blur-sm" />
          </div>
        </div>
        <CardHeader>
          <CardTitle className="font-headline text-lg tracking-tight leading-tight">{university.name}</CardTitle>
        </CardHeader>
        <CardContent className="flex-grow">
          <p className="text-sm text-muted-foreground line-clamp-2">{university.description}</p>
        </CardContent>
        <CardFooter className="flex justify-between items-center text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <MapPin className="h-4 w-4" />
            <span>{university.location}</span>
          </div>
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 text-accent fill-accent" />
            <span>#{university.ranking}</span>
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}

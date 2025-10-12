import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { universities } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import FavoriteButton from '@/components/FavoriteButton';
import { ExternalLink, Users, Calendar, Target, School, Home, Award, Globe, BookUser, ArrowLeft } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import ImageUploader from '@/components/ImageUploader';
import { University } from '@/lib/types';

export async function generateStaticParams() {
  return universities.map((uni) => ({
    slug: uni.slug,
  }));
}

type UniversityPageProps = {
  params: { slug: string };
};

// This is a temporary solution to find and update university data in the static list.
// In a real application, this would be a database call.
let universityData: University[] = [...universities];

const findUniversity = (slug: string) => universityData.find((uni) => uni.slug === slug);

const updateUniversityImageUrl = (slug: string, newImageUrl: string) => {
  const uniIndex = universityData.findIndex((uni) => uni.slug === slug);
  if (uniIndex !== -1) {
    universityData[uniIndex].imageUrl = newImageUrl;
    console.log(`Updated image URL for ${universityData[uniIndex].name}`);
  }
};


export default function UniversityPage({ params }: UniversityPageProps) {
  const university = findUniversity(params.slug);

  if (!university) {
    notFound();
  }

  const formatCurrency = (amount: number) => new Intl.NumberFormat('en-PK', { style: 'currency', currency: 'PKR', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(amount);

  const handleImageUpload = (url: string) => {
    // In a real app, you would likely re-fetch data or use a state management library.
    // For this static example, we'll just update the local variable.
    updateUniversityImageUrl(params.slug, url);
    // We would need a way to trigger a re-render. For now, a page reload would show the change.
    window.location.reload();
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <Button asChild variant="ghost" className="pl-2">
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to UniCompass
          </Link>
        </Button>
      </div>

      <div className="relative h-64 md:h-96 w-full rounded-lg overflow-hidden shadow-lg mb-8">
        {university.imageUrl && (
          <Image
            src={university.imageUrl}
            alt={`Campus of ${university.name}`}
            fill
            className="object-cover"
            priority
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-0 left-0 p-6 md:p-8">
          <h1 className="font-headline text-3xl md:text-5xl font-bold text-white tracking-tight">{university.name}</h1>
          <p className="text-lg text-white/90 mt-2">{university.location}</p>
        </div>
        <div className="absolute top-4 right-4 z-10">
          <FavoriteButton universityId={university.id} className="bg-white/70 hover:bg-white backdrop-blur-sm" />
        </div>
        <div className="absolute top-16 right-4 z-10">
            <ImageUploader universityId={university.id} onImageUpload={handleImageUpload} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>About {university.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-foreground/80 leading-relaxed">{university.longDescription}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Programs Offered</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {university.programs.map((program) => (
                <Badge key={program} variant="secondary" className="text-base py-1 px-3">{program}</Badge>
              ))}
            </CardContent>
          </Card>

           <Card>
              <CardHeader>
                <CardTitle>Important Links</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <Button asChild variant="outline">
                  <a href={university.websiteUrl} target="_blank" rel="noopener noreferrer">
                    <Globe className="mr-2 h-4 w-4" />
                    Main Website
                  </a>
                </Button>
                <Button asChild variant="outline">
                  <a href={university.applicationLink} target="_blank" rel="noopener noreferrer">
                    <School className="mr-2 h-4 w-4" />
                    Admission Portal
                  </a>
                </Button>
                <Button asChild variant="outline">
                  <a href={university.eligibilityUrl} target="_blank" rel="noopener noreferrer">
                    <BookUser className="mr-2 h-4 w-4" />
                    Eligibility Criteria
                  </a>
                </Button>
              </CardContent>
            </Card>
        </div>

        <div className="space-y-6">
          <Card className="bg-primary/5">
            <CardHeader>
              <CardTitle>Quick Facts</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
                <div className="flex items-center"><Award className="h-5 w-5 mr-3 text-primary"/><span>National Ranking: <strong className="font-semibold">#{university.ranking}</strong></span></div>
                <Separator/>
                <div className="flex items-center"><Target className="h-5 w-5 mr-3 text-primary"/><span>Acceptance Rate: <strong className="font-semibold">{university.admissions.acceptanceRate}%</strong></span></div>
                <Separator/>
                <div className="flex items-center"><Calendar className="h-5 w-5 mr-3 text-primary"/><span>Admissions Open: <strong className="font-semibold">{university.admissions.deadline}</strong></span></div>
            </CardContent>
          </Card>

           <Card>
            <CardHeader>
              <CardTitle>Annual Tuition (PKR)</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between items-center"><span className="text-muted-foreground">In-State:</span> <strong className="font-semibold text-lg">{formatCurrency(university.tuition.inState)}</strong></div>
              <div className="flex justify-between items-center"><span className="text-muted-foreground">Out-of-State:</span> <strong className="font-semibold text-lg">{formatCurrency(university.tuition.outOfState)}</strong></div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Student Life</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
                <div className="flex items-center"><Users className="h-5 w-5 mr-3 text-primary"/><span>Over <strong className="font-semibold">{university.studentLife.clubs}</strong> student clubs</span></div>
                {university.studentLife.housing && <div className="flex items-center"><Home className="h-5 w-5 mr-3 text-primary"/><span>On-campus housing available</span></div>}
            </CardContent>
          </Card>

          <Button asChild size="lg" className="w-full">
            <a href={university.applicationLink} target="_blank" rel="noopener noreferrer">
              Apply Now
              <ExternalLink className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}

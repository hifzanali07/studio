export interface University {
  id: string;
  slug: string;
  name: string;
  location: string;
  description: string;
  longDescription: string;
  imageUrl: string;
  programs: string[];
  ranking: number;
  admissions: {
    acceptanceRate: number;
    deadline: string;
  };
  tuition: {
    inState: number;
    outOfState: number;
  };
  studentLife: {
    housing: boolean;
    clubs: number;
    sports: string[];
  };
  websiteUrl: string;
  applicationLink: string;
  eligibilityUrl: string;
}

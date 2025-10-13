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
  rankings: {
    national: string;
    qs: string;
    the: string;
    arwu: string;
  };
  admissions: {
    acceptanceRate: number;
    deadline: string;
  };
  tuition: {
    semesterFrom: number;
    semesterTo: number;
    isAnnual?: boolean;
    note?: string;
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

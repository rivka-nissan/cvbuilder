export interface PersonalInfo {
  fullName: string;
  email: string;
  phone: string;
  description: string;
}

export interface Education {
  institution: string;
  degreeType: string;
  field: string;
  startDate: string;
  endDate: string;
  status: string;
  average: number | null;
  courses: string[];
  distinction: boolean;
  description: string;
}

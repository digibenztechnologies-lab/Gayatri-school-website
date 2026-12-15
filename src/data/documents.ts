export type SchoolDocument = {
  title: string;
  category: string;
  file?: `/documents/${string}.pdf`;
  issueDate?: string;
  expires?: string;
  updated?: string;
  applicable?: boolean;
  published: boolean;
  description?: string;
};

function pending(category: string, titles: string[]): SchoolDocument[] {
  return titles.map(title => ({ title, category, published: false }));
}

export const certificates = [
  ...pending('Recognition', ['School recognition certificate', 'Board affiliation or recognition letter', 'Affiliation extension or renewal letter', 'Society or trust registration certificate', 'State government NOC']),
  ...pending('Safety', ['Building safety certificate', 'Fire safety certificate', 'Drinking water and sanitation certificate']),
  ...pending('Premises and other records', ['Land or premises certificate', 'Other applicable education department documents']),
];

export const academicDocuments = pending('Academic and administrative', [
  'Fee structure', 'Annual academic calendar', 'School annual report', 'School Management Committee',
  'Parent Teacher Association', 'Admission policy', 'Prescribed books list', 'Applicable academic results', 'School rules and regulations',
  'Curriculum', 'Assessment information', 'Admission form', 'Age eligibility',
]);

export const transferCertificates: SchoolDocument[] = [];

export type Notice = { title: string; date: string; description: string; pdf?: SchoolDocument['file']; session?: string; published: boolean };
export const notices: Notice[] = [];

export type Staff = { name: string; designation: string; qualification: string; teaching?: string; portrait?: string; published: boolean };
export const faculty: Staff[] = [];
export const staffSummary = [
  { label: 'Total teaching staff', value: '' },
  { label: 'Teacher names and designations', value: '' },
  { label: 'Teacher qualifications', value: '' },
  { label: 'Teacher-class ratio', value: '' },
  { label: 'Other approved staff information', value: '' },
];

export const infrastructure = [
  'Campus area', 'Classroom count', 'Classroom dimensions', 'Library information', 'Computer facilities',
  'Sports facilities', 'Drinking water', 'Toilets', 'Internet access', 'Safety arrangements', 'School inspection video',
].map(label => ({ label, value: '' }));

export type Facility = { title: string; description?: string; image?: string; alt?: string; published: boolean };
export const facilities: Facility[] = [
  'Classrooms', 'Library', 'Computer education', 'Sports and physical education', 'Activity areas', 'School safety and hygiene',
].map(title => ({ title, published: false }));

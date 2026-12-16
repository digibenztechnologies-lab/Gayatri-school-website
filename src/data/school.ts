export const school = {
  name: 'Gayatri Public School',
  officialName: 'Gayatri Public School Chhainsa',
  locality: 'Chhainsa, Ballabhgarh, Faridabad',
  address: 'Nearby Post Office, Chhainsa, Ballabhgarh, Faridabad, Haryana 121004, India',
  established: '1999',
  phone: '+91 96509 78056',
  tel: 'tel:+919650978056',
  email: 'gayatripublicschoolchhainsa@gmail.com',
  hours: '8:00 AM – 2:00 PM',
  workingDays: 'Monday to Saturday, awaiting school confirmation',
  session: 'April to March, awaiting school confirmation',
  board: 'HBSE / BSEH — Haryana Board',
  boardVerified: false,
  reference: 'G1/99/2407-08',
  referenceVerified: false,
  code: '29854',
  udise: '619010841',
  udiseVerified: false,
  recognitionValidity: '',
  principal: 'Mr. Umesh Rawat',
  designation: 'Principal & Chairman',
  qualification: '',
  medium: 'English',
  category: 'Co-educational',
  grades: 'Nursery to Class VIII',
  motto: 'विद्या ददाति विनयम्',
  mottoHindi: 'विद्या विनम्रता प्रदान करती है।',
  mottoEnglish: 'Knowledge bestows humility.',
  directions: 'https://www.google.com/maps/place/Gayatri+Public+School+,+Chhainsa/@28.2601441,77.4607102,17z/data=!3m1!4b1!4m6!3m5!1s0x390ccfaf29ff1243:0x2fa76205a2442a25!8m2!3d28.2601441!4d77.4607102!16s%2Fg%2F11yrsgpfvf?entry=ttu&g_ep=EgoyMDI2MTIxMy4wIKXMDSoASAFQAw%3D%3D',
  mapEmbed: 'https://www.google.com/maps?q=28.2601441,77.4607102&z=17&output=embed',
  introduction: 'Established in 1999, Gayatri Public School, Chhainsa, is committed to fostering academic learning, strong moral values, discipline and the holistic development of every child. Our aim is to create a supportive educational environment where students develop confidence, curiosity and a lifelong love for learning.',
  vision: 'To nurture knowledgeable, confident, disciplined and responsible individuals who contribute positively to society.',
  mission: 'To provide a supportive educational environment that encourages academic learning, moral values, personal growth and a lifelong commitment to learning.',
};

export const wings = [
  { title: 'Pre-Primary Wing', range: 'Nursery – UKG', classes: ['Nursery', 'LKG', 'UKG'], description: 'Develop curiosity, language and confidence in the first years of school.' },
  { title: 'Primary Wing', range: 'Classes I – V', classes: ['Class I', 'Class II', 'Class III', 'Class IV', 'Class V'], description: 'Build strong foundations in reading, numeracy and independent learning.' },
  { title: 'Middle Wing', range: 'Classes VI – VIII', classes: ['Class VI', 'Class VII', 'Class VIII'], description: 'Deepen understanding and build the confidence to think and work independently.' },
];

export const values = ['Knowledge', 'Discipline', 'Integrity', 'Respect', 'Confidence', 'Responsibility'];
export const admissionSteps = [
  'Contact the school office.',
  'Discuss class availability and eligibility.',
  'Obtain the official admission form and document requirements.',
  'Complete the school-prescribed admission process.',
];

export const navigation = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about', links: [
    { label: 'School Overview', href: '/about' }, { label: 'Vision & Mission', href: '/about#vision' },
    { label: 'Principal’s Message', href: '/principal-message' }, { label: 'Management', href: '/school-management' },
  ] },
  { label: 'Academics', href: '/academics', links: [
    { label: 'Classes Offered', href: '/academics#classes' }, { label: 'Academic Calendar', href: '/academic-calendar' },
    { label: 'Curriculum', href: '/academics#resources' }, { label: 'Faculty', href: '/faculty' },
  ] },
  { label: 'Admissions', href: '/admissions', links: [
    { label: 'Admission Information', href: '/admissions' }, { label: 'Admission Process', href: '/admissions#process' },
    { label: 'Fee Structure', href: '/fee-structure' },
  ] },
  { label: 'Facilities', href: '/facilities' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Public Disclosure', href: '/public-disclosure' },
  { label: 'Contact Us', href: '/contact' },
];

export const metadataByPage = {
  about: ['About Us', 'Learn about the history, vision, mission and leadership of Gayatri Public School, Chhainsa.'],
  'principal-message': ['Principal’s Message', 'Read the complete Hindi message from Mr. Umesh Rawat, Principal and Chairman.'],
  academics: ['Academics', 'Explore the pre-primary, primary and middle wings and all classes from Nursery to Class VIII.'],
  admissions: ['Admissions', 'Find out how to enquire about admission to Gayatri Public School, Chhainsa.'],
  facilities: ['Facilities', 'Find information about the school’s classrooms, activities, sports and facilities.'],
  faculty: ['Faculty', 'Find school-approved staff and teaching information.'],
  gallery: ['Photo Gallery', 'Explore illustrative images of campus, classroom activities and school life.'],
  'public-disclosure': ['Public Disclosure & School Information', 'Find school information, document availability, staff details and infrastructure updates.'],
  notices: ['Notices & Announcements', 'Check for the latest school notices and announcements.'],
  'fee-structure': ['Fee Structure', 'Find the school’s approved fee information and office contact details.'],
  'academic-calendar': ['Academic Calendar', 'Check for the latest approved academic calendar.'],
  'annual-report': ['Annual Report', 'Find the school’s published annual reports.'],
  'transfer-certificates': ['Transfer Certificates', 'Find information on requesting a transfer certificate from the school office.'],
  'school-management': ['School Management', 'Find approved school management and parent-teacher association documents.'],
  'privacy-policy': ['Privacy Policy', 'Learn how the website handles contact information and email enquiries.'],
  contact: ['Contact Us', 'Call, email or find directions to Gayatri Public School in Chhainsa, Faridabad.'],
  sitemap: ['Sitemap', 'Find every page on the Gayatri Public School website.'],
} as const;

export type SchoolPage = keyof typeof metadataByPage;

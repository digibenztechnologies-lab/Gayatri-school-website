export const images = {
  logo: '/images/brand/school-logo.webp',
  portrait: '/images/leadership/umesh-rawat.jpg',
  campus: '/images/hero/campus.jpg',
  classroom: '/images/hero/classroom.jpg',
  schoolLife: '/images/hero/school-life.jpg',
  library: '/images/gallery/library.jpg',
  art: '/images/gallery/art.jpg',
  football: '/images/gallery/football.jpg',
  dance: '/images/gallery/dance.jpg',
  schoolTrip: '/images/gallery/school-trip.jpg',
};

export const galleryCategories = ['All', 'Campus', 'Academics', 'Events', 'Sports', 'Cultural Activities', 'Celebrations'] as const;
export type GalleryItem = {
  src: string;
  title: string;
  category: Exclude<(typeof galleryCategories)[number], 'All'>;
  alt: string;
  date?: string;
  published: boolean;
  illustrative: boolean;
};

export const gallery: GalleryItem[] = [
  { src: images.campus, title: 'School courtyard', category: 'Campus', alt: 'A sunlit school courtyard with a green lawn', published: true, illustrative: true },
  { src: images.classroom, title: 'In the classroom', category: 'Academics', alt: 'A teacher talking with pupils at their desks', published: true, illustrative: true },
  { src: images.art, title: 'Art workshop', category: 'Cultural Activities', alt: 'Children painting together at a table', published: true, illustrative: true },
  { src: images.football, title: 'Football at playtime', category: 'Sports', alt: 'Children playing football on a lawn', published: true, illustrative: true },
  { src: images.library, title: 'Reading together', category: 'Academics', alt: 'Children sharing open books in a library', published: true, illustrative: true },
  { src: images.schoolLife, title: 'Out on the school grounds', category: 'Sports', alt: 'Children running together across a school lawn', published: true, illustrative: true },
  { src: images.dance, title: 'School dance performance', category: 'Cultural Activities', alt: 'Students performing a colourful dance on stage', published: true, illustrative: true },
  { src: images.schoolTrip, title: 'School trip to the park', category: 'Events', alt: 'Students and teachers walking through a leafy park', published: true, illustrative: true },
];

export const heroImages = [gallery[0], gallery[1], gallery[5], gallery[6], gallery[7]];

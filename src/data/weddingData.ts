import familyCelebrationOne from '../assets/photos/family-celebration-1.jpg';
import couplePhoto from '../assets/photos/sagar-ishwari.jpg';
import familyCelebrationTwo from '../assets/photos/family-celebration-2.jpg';

export const weddingData = {
  bride: 'Ishwari', brideFull: 'Ishwari Pathak', groom: 'Sagar', groomFull: 'Sagar Dave',
  date: '2027-01-16T12:15:00+05:30', dateLabel: '16 January 2027',
  dateParts: { day: '16', month: 'January', year: '2027', weekday: 'Saturday', time: '12:15 PM', timezone: 'IST' },
  calendar: { start: '20270116T064500Z', uid: 'sagar-ishwari-20270116@wedding' },
  engagementNote: "The celebrations begin with Ganesh Sthapan on Friday, 15 January at 8:00 AM IST.",
  invitation: "With great joy, and with the blessings of Sadguru Shri Datt Maharaj and our family deity Shri Tulja Bhavani Maa, we are delighted to announce the wedding of our beloved daughter.",
  families: { groom: 'The Dave family', bride: 'The Pathak family' },
  venue: {
    name: 'Agrasen Foundation',
    nameGujarati: 'અગ્રસેન ફાઉન્ડેશન',
    address: 'Opposite Sky City, Club O7 Road, Shela, Ahmedabad',
    mapUrl: 'https://maps.app.goo.gl/Yr4jwwB1i5K1dKyf6',
  },
  contact: { name: 'The wedding families', phone: '', email: '' },
  hashtag: '#IshwariWedsSagar', instagramUrl: 'https://www.instagram.com/',
  filmUrl: './film/sagar-ishwari-wedding.mp4', filmPoster: './film/sagar-ishwari-poster.jpg',
  youtubeId: '', driveVideoId: '18rxx6v4ONfL0b_Ac_XVSo9lwvGoriH-F', templeArtwork: './temple.png', musicUrl: '',
  photos: [
    { src: couplePhoto, alt: 'Ishwari and Sagar smiling at each other', caption: 'The little moments, the forever kind of love.' },
    { src: familyCelebrationOne, alt: 'Ishwari and Sagar seated with family in front of pink drapes', caption: 'Two hearts, surrounded by love.' },
    { src: familyCelebrationTwo, alt: 'Ishwari and Sagar celebrating with family in green, maroon and gold outfits', caption: 'Two families. One beautiful beginning.' },
  ],
  story: 'Some journeys lead you somewhere. Ours led us to each other. With full hearts and our favourite people by our side, we’re beginning the most beautiful chapter yet.',
  events: [
  {
    "key": "ganesh",
    "name": "Ganesh Sthapan",
    "subtitle": "An auspicious beginning",
    "date": "15 January 2027",
    "day": "15",
    "time": "8:00 AM",
    "startISO": "2027-01-15T08:00:00+05:30",
    "description": "An auspicious beginning",
    "icon": "sun",
    "dress": "traditionalDress"
  },
  {
    "key": "lunch",
    "name": "Lunch",
    "subtitle": "Bhojan Samarambh",
    "date": "15 January 2027",
    "day": "15",
    "time": "12:00 PM",
    "startISO": "2027-01-15T12:00:00+05:30",
    "description": "Bhojan Samarambh",
    "icon": "sun",
    "dress": "traditionalDress"
  },
  {
    "key": "mameru",
    "name": "Mameru",
    "subtitle": "Blessings from the maternal family",
    "date": "15 January 2027",
    "day": "15",
    "time": "3:00 PM",
    "startISO": "2027-01-15T15:00:00+05:30",
    "description": "Blessings from the maternal family",
    "icon": "heart",
    "dress": "traditionalDress"
  },
  {
    "key": "haldi",
    "name": "Haldi Ceremony",
    "subtitle": "A little sunshine, a lot of love",
    "date": "15 January 2027",
    "day": "15",
    "time": "5:00 PM",
    "startISO": "2027-01-15T17:00:00+05:30",
    "description": "A little sunshine, a lot of love",
    "icon": "flower",
    "dress": "haldiDress"
  },
  {
    "key": "sangeet",
    "name": "Sangeet Sandhya",
    "subtitle": "An evening to remember",
    "date": "15 January 2027",
    "day": "15",
    "time": "7:30 PM",
    "startISO": "2027-01-15T19:30:00+05:30",
    "description": "An evening to remember",
    "icon": "music",
    "dress": "festiveDress"
  },
  {
    "key": "procession",
    "name": "Wedding Procession",
    "subtitle": "Jaan Prasthan",
    "date": "16 January 2027",
    "day": "16",
    "time": "9:00 AM",
    "startISO": "2027-01-16T09:00:00+05:30",
    "description": "Jaan Prasthan",
    "icon": "sun",
    "dress": "weddingDress"
  },
  {
    "key": "wedding",
    "name": "Hast Melap",
    "subtitle": "Hasta Melap",
    "date": "16 January 2027",
    "day": "16",
    "time": "12:15 PM",
    "startISO": "2027-01-16T12:15:00+05:30",
    "description": "Hasta Melap",
    "icon": "heart",
    "dress": "weddingDress"
  },
  {
    "key": "buffet",
    "name": "Lunch",
    "subtitle": "Bhojan Samarambh",
    "date": "16 January 2027",
    "day": "16",
    "time": "12:30 PM",
    "startISO": "2027-01-16T12:30:00+05:30",
    "description": "Bhojan Samarambh",
    "icon": "sun",
    "dress": "weddingDress"
  }
] as const,
};

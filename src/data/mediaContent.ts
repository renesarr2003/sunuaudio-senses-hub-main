
export const musicData = [
  {
    id: 1,
    title: 'Teranga',
    artist: 'Baaba Maal',
    duration: '4:32',
    cover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
    audioUrl: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.wav',
    genre: 'Afrobeat',
    isNew: true,
    isPopular: false,
    plays: 125420,
    likes: 8930,
    price: 0, // Gratuit
    is_premium: false
  },
  {
    id: 2,
    title: 'Dakar Blues',
    artist: 'Omar Pene',
    duration: '3:45',
    cover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop',
    audioUrl: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.wav',
    genre: 'Blues',
    isNew: false,
    isPopular: true,
    plays: 98765,
    likes: 6540,
    price: 1.99, // Payant
    is_premium: true
  },
  {
    id: 3,
    title: 'Sabar Connection',
    artist: 'Doudou Ndiaye Rose',
    duration: '5:12',
    cover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
    audioUrl: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.wav',
    genre: 'Traditional',
    isNew: false,
    isPopular: false,
    plays: 87432,
    likes: 5210,
    price: 2.99, // Payant
    is_premium: true
  },
  {
    id: 4,
    title: 'Ndagga',
    artist: 'Youssou N\'Dour',
    duration: '4:18',
    cover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
    audioUrl: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.wav',
    genre: 'Mbalax',
    isNew: true,
    isPopular: false,
    plays: 234567,
    likes: 12340,
    price: 0, // Gratuit
    is_premium: false
  },
  {
    id: 5,
    title: 'Jambaar',
    artist: 'Ismael Lô',
    duration: '3:56',
    cover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop',
    audioUrl: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.wav',
    genre: 'Folk',
    isNew: false,
    isPopular: false,
    plays: 76543,
    likes: 4320,
    price: 1.99, // Payant
    is_premium: true
  }
];

export const podcastData = [
  {
    id: 1,
    title: 'Tech Teranga',
    host: 'Amadou Diallo',
    episodes: 25,
    cover: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=300&h=300&fit=crop',
    category: 'Technologie',
    isNew: true,
    isPopular: false,
    subscribers: 15420,
    description: 'L\'actualité tech au Sénégal et en Afrique'
  },
  {
    id: 2,
    title: 'Culture Sénégal',
    host: 'Fatou Sow',
    episodes: 18,
    cover: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=300&h=300&fit=crop',
    category: 'Culture',
    isNew: false,
    isPopular: true,
    subscribers: 23100,
    description: 'Découvrez la richesse culturelle du Sénégal'
  },
  {
    id: 3,
    title: 'Économie Locale',
    host: 'Moussa Ba',
    episodes: 32,
    cover: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=300&h=300&fit=crop',
    category: 'Économie',
    isNew: false,
    isPopular: false,
    subscribers: 12800,
    description: 'Analyses économiques et entrepreneuriat au Sénégal'
  },
  {
    id: 4,
    title: 'Histoires de Chez Nous',
    host: 'Awa Diop',
    episodes: 15,
    cover: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=300&h=300&fit=crop',
    category: 'Histoire',
    isNew: true,
    isPopular: false,
    subscribers: 8950,
    description: 'Contes et légendes du Sénégal'
  }
];

export const liveEvents = [
  {
    id: 1,
    title: 'Concert Youssou N\'Dour',
    artist: 'Youssou N\'Dour',
    venue: 'Grand Théâtre National',
    viewers: 12547,
    isLive: true,
    isFree: false,
    price: '2500 FCFA',
    thumbnail: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop',
    startTime: '20:00',
    description: 'Concert exceptionnel du roi du Mbalax'
  },
  {
    id: 2,
    title: 'Podcast Teranga Tech Live',
    artist: 'Équipe Teranga Tech',
    venue: 'Studio SunuAudio',
    viewers: 3241,
    isLive: true,
    isFree: true,
    thumbnail: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=400&h=300&fit=crop',
    startTime: '19:30',
    description: 'Émission spéciale sur l\'innovation au Sénégal'
  },
  {
    id: 3,
    title: 'Sabar Night Live',
    artist: 'Doudou Ndiaye Rose Jr.',
    venue: 'Place de l\'Indépendance',
    viewers: 0,
    isLive: false,
    isFree: false,
    price: '1500 FCFA',
    thumbnail: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop',
    startTime: '21:00',
    description: 'Soirée traditionnelle de percussions sabar'
  },
  {
    id: 4,
    title: 'Festival Gorée Sessions',
    artist: 'Artistes Variés',
    venue: 'Île de Gorée',
    viewers: 8920,
    isLive: true,
    isFree: false,
    price: '3000 FCFA',
    thumbnail: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop',
    startTime: '18:00',
    description: 'Festival musical sur l\'île historique de Gorée'
  }
];

export const videoContent = [
  {
    id: 1,
    title: 'Documentaire: Musique Sénégalaise',
    duration: '45:32',
    thumbnail: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop',
    videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
    category: 'Documentaire',
    views: 34567,
    likes: 2340
  },
  {
    id: 2,
    title: 'Clip: Teranga - Baaba Maal',
    duration: '4:32',
    thumbnail: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=300&fit=crop',
    videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
    category: 'Clip Musical',
    views: 125420,
    likes: 8930
  },
  {
    id: 3,
    title: 'Interview: Omar Pene',
    duration: '12:15',
    thumbnail: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop',
    videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
    category: 'Interview',
    views: 15678,
    likes: 980
  }
];

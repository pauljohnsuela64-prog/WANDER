export interface Photograph {
  file: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  author: string;
  source: string;
  license: 'BY' | 'BY-SA';
}

interface Destination {
  slug: string;
  name: string;
  region: string;
  teaser: string;
  photo: Photograph;
}

export const destinations = [
  {
    slug: 'batanes', name: 'Batanes', region: 'Batan Island',
    teaser: 'Green headlands on the edge of the Pacific.',
    photo: {
      file: 'vayang', width: 1920, height: 838,
      alt: 'Grass-covered hills at Vayang stretching toward the sea at sunset',
      caption: 'Vayang Rolling Hills, Batanes', author: 'Glenn.manalo',
      source: 'https://commons.wikimedia.org/wiki/File:Vayang_Rolling_Hills_-_Batanes.jpg', license: 'BY-SA',
    },
  },
  {
    slug: 'banaue', name: 'Banaue', region: 'Ifugao',
    teaser: 'An amphitheatre of rice terraces in the Cordillera.',
    photo: {
      file: 'batad', width: 960, height: 682,
      alt: 'Stone-walled rice terraces surrounding the village of Batad',
      caption: 'Batad Rice Terraces, Banaue', author: 'Bien02',
      source: 'https://commons.wikimedia.org/wiki/File:Batad_Rice_Terraces_(aerial).jpg', license: 'BY',
    },
  },
  {
    slug: 'siquijor', name: 'Siquijor', region: 'Central Visayas',
    teaser: 'Clear water and rocky coves along an island shore.',
    photo: {
      file: 'salagdoong', width: 960, height: 720,
      alt: 'Clear coastal water and a rocky headland at Salagdoong Beach',
      caption: 'Salagdoong Beach, Siquijor', author: 'Lawrence Ruiz',
      source: 'https://commons.wikimedia.org/wiki/File:Salagdoong_Beach_01.JPG', license: 'BY-SA',
    },
  },
] as const satisfies readonly Destination[];


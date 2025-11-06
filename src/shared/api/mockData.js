export const mockModels = [
  {
    id: '1',
    title: 'Fantasy Dragon',
    description: 'Highly detailed fantasy dragon model with animations and textures',
    price: 2499,
    category: 'Characters',
    tags: ['fantasy', 'dragon', 'animated', 'high-poly'],
    previewImage: '/images/dragon-preview.jpg',
    fileFormat: 'FBX, OBJ, BLEND',
    polygonCount: 125000,
    fileSize: '45 MB',
    rating: 4.8,
    author: 'DragonArt3D',
    createdAt: '2024-01-15'
  },
  {
    id: '2',
    title: 'Sci-Fi Spaceship',
    description: 'Modular sci-fi spaceship with interior and exterior',
    price: 1899,
    category: 'Vehicles',
    tags: ['sci-fi', 'spaceship', 'modular', 'low-poly'],
    previewImage: '/images/spaceship-preview.jpg',
    fileFormat: 'FBX, OBJ',
    polygonCount: 75000,
    fileSize: '32 MB',
    rating: 4.6,
    author: 'SpaceWorks',
    createdAt: '2024-01-10'
  },
  {
    id: '3',
    title: 'Medieval Castle',
    description: 'Detailed medieval castle with towers and walls',
    price: 3200,
    category: 'Architecture',
    tags: ['medieval', 'castle', 'architecture', 'modular'],
    previewImage: '/images/castle-preview.jpg',
    fileFormat: 'FBX, OBJ, BLEND',
    polygonCount: 200000,
    fileSize: '68 MB',
    rating: 4.9,
    author: 'HistoryBuilds',
    createdAt: '2024-01-08'
  },
  {
    id: '4',
    title: 'Low Poly Trees Pack',
    description: 'Collection of 10 low poly trees for games',
    price: 899,
    category: 'Nature',
    tags: ['low-poly', 'trees', 'nature', 'game-ready'],
    previewImage: '/images/trees-preview.jpg',
    fileFormat: 'FBX, OBJ',
    polygonCount: 5000,
    fileSize: '15 MB',
    rating: 4.5,
    author: 'PolyNature',
    createdAt: '2024-01-05'
  }
];

export const modelApi = {
  getModels: () => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockModels), 500);
    });
  }
};
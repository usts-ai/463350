import { NFT, Project, StatData, TeamMember } from '../types';

export const featuredNFTs: NFT[] = [
  {
    id: '1',
    name: 'Cosmos Digital #001',
    description: 'Une œuvre numérique unique explorant les frontières entre le réel et le virtuel.',
    imageUrl: 'https://images.unsplash.com/photo-1634986666676-ec8fd927c23d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    price: '0.45 ETH',
    creator: 'ArtisteCrypto',
    category: 'Art Digital',
  },
  {
    id: '2',
    name: 'Meta Existence',
    description: 'Une représentation du futur où les mondes web2 et web3 convergent.',
    imageUrl: 'https://images.unsplash.com/photo-1646474099013-c89f96e5b8d4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    price: '0.75 ETH',
    creator: 'CréateurWeb3',
    category: 'Art Conceptuel',
  },
  {
    id: '3',
    name: 'Spirale Énergétique',
    description: 'Une exploration visuelle des énergies spirituelles et leur manifestation dans l\'univers blockchain.',
    imageUrl: 'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    price: '0.33 ETH',
    creator: 'EspritNFT',
    category: 'Spirituel',
  },
  {
    id: '4',
    name: 'Connexion Humaine',
    description: 'Une œuvre célébrant les liens entre les individus dans l\'espace numérique.',
    imageUrl: 'https://images.unsplash.com/photo-1618172193622-ae2d025f4032?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    price: '0.62 ETH',
    creator: 'CommunautéArt',
    category: 'Social',
  }
];

export const communityProjects: Project[] = [
  {
    id: '1',
    title: 'Centre d\'Éducation Web3',
    description: 'Projet éducatif visant à démocratiser la compréhension de la blockchain et des technologies web3.',
    imageUrl: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    fundingGoal: '15 ETH',
    currentFunding: '8.75 ETH',
    backers: 45,
    category: 'Éducation',
  },
  {
    id: '2',
    title: 'Plateforme de Soutien aux Artistes Émergents',
    description: 'Un espace pour permettre aux nouveaux artistes de présenter leurs œuvres et de recevoir un soutien de la communauté.',
    imageUrl: 'https://images.unsplash.com/photo-1569172122301-bc5008bc09c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    fundingGoal: '10 ETH',
    currentFunding: '5.2 ETH',
    backers: 32,
    category: 'Art',
  },
  {
    id: '3',
    title: 'Cercle de Méditation Numérique',
    description: 'Une initiative pour créer un espace numérique dédié à la méditation et au développement personnel dans le métavers.',
    imageUrl: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    fundingGoal: '8 ETH',
    currentFunding: '3.8 ETH',
    backers: 24,
    category: 'Bien-être',
  }
];

export const platformStats: StatData[] = [
  {
    label: 'Utilisateurs Actifs',
    value: '12,456',
    change: '+12.5%',
    isPositive: true,
  },
  {
    label: 'NFTs Créés',
    value: '35,890',
    change: '+8.3%',
    isPositive: true,
  },
  {
    label: 'Volume d\'Échanges',
    value: '250 ETH',
    change: '+15.7%',
    isPositive: true,
  },
  {
    label: 'Dons Effectués',
    value: '78.5 ETH',
    change: '+24.2%',
    isPositive: true,
  }
];

export const teamMembers: TeamMember[] = [
  {
    id: '1',
    name: 'Sophie Lacroix',
    role: 'Fondatrice & Visionnaire',
    imageUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    bio: 'Passionnée par l\'intersection entre technologie et spiritualité, Sophie a fondé ce projet pour créer un pont entre le web2 et le web3.',
    socials: [
      { platform: 'twitter', url: '#' },
      { platform: 'linkedin', url: '#' }
    ]
  },
  {
    id: '2',
    name: 'Thomas Bernard',
    role: 'Développeur Blockchain',
    imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    bio: 'Expert en développement blockchain et smart contracts, Thomas travaille à rendre la technologie accessible à tous.',
    socials: [
      { platform: 'twitter', url: '#' },
      { platform: 'github', url: '#' }
    ]
  },
  {
    id: '3',
    name: 'Léa Martin',
    role: 'Directrice Artistique',
    imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    bio: 'Avec une passion pour les arts numériques, Léa guide la vision esthétique du projet et l\'expérience utilisateur.',
    socials: [
      { platform: 'instagram', url: '#' },
      { platform: 'behance', url: '#' }
    ]
  }
];

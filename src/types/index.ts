export interface NFT {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  price: string;
  creator: string;
  category: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  fundingGoal: string;
  currentFunding: string;
  backers: number;
  category: string;
}

export interface StatData {
  label: string;
  value: string;
  icon?: string;
  change?: string;
  isPositive?: boolean;
}

export interface NavigationItem {
  name: string;
  path: string;
  children?: NavigationItem[];
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  imageUrl: string;
  bio: string;
  socials: { platform: string; url: string }[];
}

export interface NavItem {
  label: string;
  href: string;
  subItems?: string[];
}

export interface SocialLink {
  platform: 'facebook' | 'instagram' | 'linkedin';
  url: string;
}

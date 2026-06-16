export interface Project {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  spanClass: string;
  year: string;
  tag: string;
}

export interface CurationItem {
  id: string;
  title: string;
  description: string;
  iconType: 'flower' | 'frame' | 'feather' | 'cup';
  detailedText: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export interface BotanicalFlower {
  id: string;
  name: string;
  scientificName: string;
  colorName: string;
  hex: string;
  description: string;
  imageUrl: string;
  symbolism: string;
}

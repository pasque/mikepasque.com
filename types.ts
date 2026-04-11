export interface Photo {
  id: string;
  url: string;
  title: string;
  description: string;
  category: string;
  location?: string;
  date?: string;
}

export interface Collection {
  id: string;
  title: string;
  slug: string;
  coverImage: string;
  description: string;
  photos: Photo[];
}

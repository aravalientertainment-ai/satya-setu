export type Language = 'en' | 'hi' | 'fr' | 'es' | 'de';

export type Mood =
  | 'Romantic'
  | 'Veer'
  | 'Hasya'
  | 'Karuna'
  | 'Bhakti'
  | 'Deshbhakti'
  | 'Darshanik'
  | 'Prem'
  | 'Virah';

export type SahityaType =
  | 'Poem'
  | 'Story'
  | 'Article'
  | 'Essay'
  | 'Novel'
  | 'Devotional'
  | 'Regional'
  | 'Lyrics';

export type MultilingualText = {
  [key: string]: string;
};

export type AuthorRole = 'Writer' | 'Poet' | 'Lyricist' | 'Editor' | 'Chief Editor' | 'Ads Manager';

export type Author = {
  id: string;
  name: string;
  avatarUrl: string;
  role: AuthorRole;
  isVerified?: boolean;
};

export type Sahitya = {
  id: string;
  title: MultilingualText;
  content: MultilingualText;
  excerpt: MultilingualText;
  author: Author;
  type: SahityaType;
  moods: Mood[];
  coverImageUrl: string;
  views: number;
  likes: number;
  createdAt: string;
  status: 'Draft' | 'Published' | 'Under Review' | 'Rejected';
  audioReadingMode: 'Single' | 'Character-wise';
  enableAds?: boolean;
  plagiarismReport?: {
    isPlagiarized: boolean;
    reason: string;
  }
};

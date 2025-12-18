export type HeroSlide = {
  id: string;
  title: string;
  subtitle: string;
  link: string;
  type: 'image' | 'video';
  mediaUrl: string;
  mediaHint?: string;
};

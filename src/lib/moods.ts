import type { Mood, MultilingualText } from '@/types/sahitya';
import type { LucideIcon } from 'lucide-react';
import { Heart, Swords, Smile, Droplet, Hand, Flag, BrainCircuit, BookHeart } from 'lucide-react';

export const moods: {
  name: Mood;
  translation: MultilingualText;
  icon: LucideIcon;
  color: string;
}[] = [
  { name: 'Romantic', translation: { en: 'Romantic', hi: 'शृंगार' }, icon: Heart, color: 'text-rose-400' },
  { name: 'Veer', translation: { en: 'Heroism', hi: 'वीर' }, icon: Swords, color: 'text-red-500' },
  { name: 'Hasya', translation: { en: 'Comedy', hi: 'हास्य' }, icon: Smile, color: 'text-yellow-400' },
  { name: 'Karuna', translation: { en: 'Sorrow', hi: 'करुण' }, icon: Droplet, color: 'text-blue-400' },
  { name: 'Bhakti', translation: { en: 'Devotion', hi: 'भक्ति' }, icon: Hand, color: 'text-orange-400' },
  { name: 'Deshbhakti', translation: { en: 'Patriotism', hi: 'देशभक्ति' }, icon: Flag, color: 'text-green-500' },
  { name: 'Darshanik', translation: { en: 'Philosophical', hi: 'दार्शनिक' }, icon: BrainCircuit, color: 'text-purple-400' },
  { name: 'Prem', translation: { en: 'Love', hi: 'प्रेम' }, icon: BookHeart, color: 'text-pink-400' },
  { name: 'Virah', translation: { en: 'Separation', hi: 'विरह' }, icon: Heart, color: 'text-gray-400' },
];

export const getMoodDetails = (moodName: Mood) => {
    return moods.find(m => m.name === moodName);
}

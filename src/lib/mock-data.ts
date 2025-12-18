import type { Sahitya, Author } from '@/types/sahitya';
import { PlaceHolderImages } from './placeholder-images';

const authors: Author[] = [
  { id: '1', name: 'Kabir Das', avatarUrl: PlaceHolderImages.find(img => img.id === 'author-1')?.imageUrl || '', role: 'Poet' },
  { id: '2', name: 'Mira Bai', avatarUrl: PlaceHolderImages.find(img => img.id === 'author-2')?.imageUrl || '', role: 'Poet' },
  { id: '3', name: 'Jaishankar Prasad', avatarUrl: PlaceHolderImages.find(img => img.id === 'author-3')?.imageUrl || '', role: 'Writer' },
  { id: '4', name: 'Makhanlal Chaturvedi', avatarUrl: PlaceHolderImages.find(img => img.id === 'author-1')?.imageUrl || '', role: 'Writer' },
];

export const mockSahitya: Sahitya[] = [
  {
    id: '1',
    title: {
      hi: 'बुरा जो देखन मैं चला',
      en: 'I Went to See the Evil',
    },
    content: {
      hi: `बुरा जो देखन मैं चला, बुरा न मिलिया कोय,
जो दिल खोजा आपना, मुझसे बुरा न कोय।`,
      en: `Bura jo dekhan main chala, bura na miliya koy,
Jo dil khoja aapna, mujhse bura na koy.`,
    },
    excerpt: {
      hi: 'बुरा जो देखन मैं चला, बुरा न मिलिया कोय...',
      en: 'When I went searching for evil, I found no one...',
    },
    author: authors[0],
    type: 'Poem',
    moods: ['Darshanik', 'Bhakti'],
    coverImageUrl: PlaceHolderImages.find(img => img.id === 'sahitya-1')?.imageUrl || '',
    views: 1024,
    likes: 512,
    createdAt: '2023-10-26T10:00:00Z',
    status: 'Published',
    audioReadingMode: 'Single',
  },
  {
    id: '2',
    title: {
      hi: 'पायो जी मैंने राम रतन धन पायो',
      en: 'I Have Received the Jewel of Ram',
    },
    content: {
        hi: `पायो जी मैंने राम रतन धन पायो।
वस्तु अमोलक दी मेरे सतगुरु, किरपा कर अपनायो॥
जनम-जनम की पूँजी पाई, जग में सभी खोवायो॥
खरचै नहिं कोई चोर न लेवै, दिन-दिन बढ़त सवायो॥
सत की नाँव, खेवटिया सतगुरु, भवसागर तर आयो॥
'मीरा' के प्रभु गिरिधर नागर, हरख-हरख जस पायो॥`,
        en: `Payo ji maine Ram Ratan dhan payo.
Vastu amolak di mere Satguru, kirpa kar apnayo.
Janam-janam ki punji payee, jag mein sabhi khovayo.
Kharchai nahin koi chor na levai, din-din badhat savayo.
Sat ki naav, khevatiya Satguru, bhavasagar tar aayo.
'Meera' ke prabhu Giridhar Nagar, harakh-harakh jas payo.`,
    },
    excerpt: {
      hi: 'पायो जी मैंने राम रतन धन पायो। वस्तु अमोलक दी मेरे सतगुरु...',
      en: 'I have received the jewel of Ram\'s name. My true guru gave me a priceless thing...',
    },
    author: authors[1],
    type: 'Devotional',
    moods: ['Bhakti', 'Prem'],
    coverImageUrl: PlaceHolderImages.find(img => img.id === 'sahitya-2')?.imageUrl || '',
    views: 2048,
    likes: 1024,
    createdAt: '2023-10-25T12:00:00Z',
    status: 'Published',
    audioReadingMode: 'Single',
  },
  {
    id: '3',
    title: {
      hi: 'कामायनी',
      en: 'Kamayani',
    },
    content: {
        hi: `हिमगिरि के उत्तुंग शिखर पर, बैठ शिला की शीतल छाँह
एक पुरुष, भीगे नयनों से, देख रहा था प्रलय प्रवाह।
नीचे जल था ऊपर हिम था, एक तरल था एक सघन,
एक तत्व की ही प्रधानता, कहो उसे जड़ या चेतन।`,
        en: `Himgiri ke uttung shikhar par, baith shila ki sheetal chhanh
Ek purush, bheege nayanon se, dekh raha tha pralay pravah.
Neeche jal tha upar him tha, ek taral tha ek saghan,
Ek tatva ki hi pradhanata, kaho use jad ya chetan.`,
    },
    excerpt: {
      hi: 'हिमगिरि के उत्तुंग शिखर पर, बैठ शिला की शीतल छाँह...',
      en: 'On the high peak of the Himalayas, sitting in the cool shade of a rock...',
    },
    author: authors[2],
    type: 'Novel',
    moods: ['Darshanik', 'Karuna', 'Virah'],
    coverImageUrl: PlaceHolderImages.find(img => img.id === 'sahitya-3')?.imageUrl || '',
    views: 1536,
    likes: 768,
    createdAt: '2023-10-24T14:00:00Z',
    status: 'Published',
    audioReadingMode: 'Character-wise',
  },
  {
    id: '4',
    title: {
      hi: 'पुष्प की अभिलाषा',
      en: 'The Desire of a Flower'
    },
    content: {
        hi: `चाह नहीं, मैं सुरबाला के
गहनों में गूँथा जाऊँ,
चाह नहीं प्रेमी-माला में बिंध
प्यारी को ललचाऊँ,
चाह नहीं सम्राटों के शव पर
हे हरि, डाला जाऊँ,
चाह नहीं देवों के सिर पर
चढ़ूँ भाग्य पर इठलाऊँ,
मुझे तोड़ लेना बनमाली,
उस पथ पर देना तुम फेंक।
मातृ-भूमि पर शीश- चढ़ाने,
जिस पथ जावें वीर अनेक।`,
        en: `Chah nahin, main surbala ke
Gehnon mein goontha jaun,
Chah nahin premi-mala mein bindh
Pyari ko lalchaun,
Chah nahin samraton ke shav par
He hari, dala jaun,
Chah nahin devon ke sir par
Chadhun bhagya par ithlaun,
Mujhe tod lena banmali,
Us path par dena tum phenk.
Matri-bhumi par sheesh-chadhane,
Jis path javein veer anek.`
    },
    excerpt: {
        hi: 'चाह नहीं, मैं सुरबाला के गहनों में गूँथा जाऊँ...',
        en: 'I do not wish to be woven into the jewelry of a celestial maiden...'
    },
    author: authors[3],
    type: 'Poem',
    moods: ['Deshbhakti', 'Veer'],
    coverImageUrl: PlaceHolderImages.find(img => img.id === 'sahitya-4')?.imageUrl || '',
    views: 3000,
    likes: 2500,
    createdAt: '2023-10-23T16:00:00Z',
    status: 'Published',
    audioReadingMode: 'Single'
  }
];

export const heroContent: Sahitya[] = mockSahitya.slice(0, 3);

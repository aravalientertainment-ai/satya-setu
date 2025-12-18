import type { Sahitya, Author } from '@/types/sahitya';
import { PlaceHolderImages } from './placeholder-images';

const authors: Author[] = [
  { id: '1', name: 'Kabir Das', avatarUrl: PlaceHolderImages.find(img => img.id === 'author-1')?.imageUrl || '', role: 'Poet' },
  { id: '2', name: 'Mira Bai', avatarUrl: PlaceHolderImages.find(img => img.id === 'author-2')?.imageUrl || '', role: 'Poet' },
  { id: '3', name: 'Jaishankar Prasad', avatarUrl: PlaceHolderImages.find(img => img.id === 'author-3')?.imageUrl || '', role: 'Writer' },
  { id: '4', name: 'Makhanlal Chaturvedi', avatarUrl: PlaceHolderImages.find(img => img.id === 'author-4')?.imageUrl || '', role: 'Writer' },
  { id: '5', name: 'Surdas', avatarUrl: PlaceHolderImages.find(img => img.id === 'author-5')?.imageUrl || '', role: 'Poet' },
  { id: '6', name: 'Bihari Lal', avatarUrl: PlaceHolderImages.find(img => img.id === 'author-6')?.imageUrl || '', role: 'Poet' },
  { id: '7', name: 'Anonymous', avatarUrl: PlaceHolderImages.find(img => img.id === 'author-7')?.imageUrl || '', role: 'Writer' },
  { id: '8', name: 'Ramdhari Singh Dinkar', avatarUrl: PlaceHolderImages.find(img => img.id === 'author-8')?.imageUrl || '', role: 'Poet' },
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
  },
  {
    id: '5',
    title: {
      hi: 'मैया मोरी, मैं नहिं माखन खायो',
      en: 'Mother, I Did Not Eat the Butter'
    },
    content: {
        hi: `मैया मोरी, मैं नहिं माखन खायो।
भोर भयो गैयन के पाछे, मधुवन मोहिं पठायो॥
चार पहर बंसीबट भटक्यो, साँझ परे घर आयो।
मैं बालक बहिंयन को छोटो, छींको किहि बिधि पायो॥
ग्वाल-बाल सब बैर परे हैं, बरबस मुख लपटायो।
तू जननी मन की अति भोरी, इनके कहे पतिआयो॥
यह लै अपनी लकुटि-कमरिया, बहुतहिं नाच नचायो।
'सूरदास' तब बिहँसि जसोदा, लै उर-कंठ लगायो॥`,
        en: `Maiya mori, main nahin makhan khayo.
Bhor bhayo gaiyan ke paachhe, Madhuban mohin pathayo.
Chaar pahar bansibat bhatkyo, saanjh pare ghar aayo.
Main baalak bahiyan ko chhoto, chheenko kihi bidhi paayo.
Gwaal-baal sab bair pare hain, barbas mukh laptayo.
Tu janani mann ki ati bhori, inke kahe patiyayo.
Yeh le apni lakuti-kamariya, bahutahin naach nachayo.
'Surdas' tab bihansi Jasoda, le ur-kanth lagayo.`
    },
    excerpt: {
        hi: 'मैया मोरी, मैं नहिं माखन खायो। भोर भयो गैयन के पाछे...',
        en: 'Mother, I did not eat the butter. Since morning I was after the cows...'
    },
    author: authors[4],
    type: 'Devotional',
    moods: ['Bhakti', 'Prem', 'Hasya'],
    coverImageUrl: PlaceHolderImages.find(img => img.id === 'sahitya-5')?.imageUrl || '',
    views: 5200,
    likes: 3100,
    createdAt: '2023-11-01T09:00:00Z',
    status: 'Published',
    audioReadingMode: 'Single'
  },
  {
    id: '6',
    title: {
      hi: 'सतसई के दोहे',
      en: 'Dohas of Satsai'
    },
    content: {
        hi: `मेरी भव बाधा हरो, राधा नागरि सोइ।
जा तन की झाँई परे, स्याम हरित दुति होइ॥`,
        en: `Meri bhav badha haro, Radha Nagari soi.
Ja tan ki jhaai pare, Shyam harit duti hoi.`
    },
    excerpt: {
        hi: 'मेरी भव बाधा हरो, राधा नागरि सोइ। जा तन की झाँई परे...',
        en: 'Oh Radha, remover of worldly troubles, by the mere glimpse of your form...'
    },
    author: authors[5],
    type: 'Poem',
    moods: ['Bhakti', 'Darshanik', 'Romantic'],
    coverImageUrl: PlaceHolderImages.find(img => img.id === 'sahitya-6')?.imageUrl || '',
    views: 4100,
    likes: 2800,
    createdAt: '2023-10-28T11:00:00Z',
    status: 'Published',
    audioReadingMode: 'Single'
  },
  {
    id: '7',
    title: {
      hi: 'घूमर (राजस्थानी लोक)',
      en: 'Ghoomar (Rajasthani Folk)'
    },
    content: {
        hi: `म्हारी घूमर छे नखराळी ए माँ, घूमर रमवा म्हें जास्यां।
ओ राजरी घूमर रमवा म्हें जास्यां।
म्हारा परण्याजी तो गया परदेस, सासुजी मारे छे बोल।
म्हारी घूमर छे नखराळी ए माँ...`,
        en: `Mhari ghoomar chhe nakhrali aye maa, ghoomar ramva mhe jasyan.
O rajri ghoomar ramva mhe jasyan.
Mhara parnyaji to gaya pardes, sasuji maare chhe bol.
Mhari ghoomar chhe nakhrali aye maa...`
    },
    excerpt: {
        hi: 'म्हारी घूमर छे नखराळी ए माँ, घूमर रमवा म्हें जास्यां।',
        en: 'My Ghoomar is full of grace, mother, I will go to play Ghoomar...'
    },
    author: authors[6],
    type: 'Regional',
    moods: ['Prem', 'Virah'],
    coverImageUrl: PlaceHolderImages.find(img => img.id === 'sahitya-7')?.imageUrl || '',
    views: 1800,
    likes: 950,
    createdAt: '2023-11-05T15:00:00Z',
    status: 'Published',
    audioReadingMode: 'Single'
  },
  {
    id: '8',
    title: {
      hi: 'पानी आली पानी प्यादे (हरियाणवी लोक)',
      en: 'Paani Aali Paani Pyade (Haryanvi Folk)'
    },
    content: {
        hi: `क्यूँ खड़ी खड़ी तू हालै रै, गोरा-गात नै क्यूँ घालै रै।
तेरा भीतरला दीखै अंग, जणू कांच पड़े मारै ढंग।
पानी आली पानी प्यादे, क्यूँ अनमोल खड़ी करै।`,
        en: `Kyun khadi khadi tu haale re, gora-gaat ne kyun ghaale re.
Tera bhitarla deekhe ang, janu kaanch pade maare dhang.
Paani aali paani pyade, kyun anmol khadi kare.`
    },
    excerpt: {
        hi: 'पानी आली पानी प्यादे, क्यूँ अनमोल खड़ी करै।',
        en: 'O water-bearer, give me water, why do you stand pricelessly...'
    },
    author: authors[6],
    type: 'Regional',
    moods: ['Romantic'],
    coverImageUrl: PlaceHolderImages.find(img => img.id === 'sahitya-8')?.imageUrl || '',
    views: 2200,
    likes: 1100,
    createdAt: '2023-11-02T18:00:00Z',
    status: 'Published',
    audioReadingMode: 'Single'
  },
  {
    id: '9',
    title: {
        hi: 'रश्मिरथी',
        en: 'Rashmirathi'
    },
    content: {
        hi: `'क्षमा, दया, तप, त्याग, मनोबल
सबका लिया सहारा
पर नर व्याघ्र सुयोधन तुमसे
कहो, कहाँ कब हारा?
क्षमाशील हो रिपु-समक्ष
तुम हुए विनीत जितना ही
दुष्ट कौरवों ने तुमको
कायर समझा उतना ही।`,
        en: `'Kshama, daya, tap, tyag, manobal
Sabka liya sahara
Par nar vyaghra Suyodhan tumse
Kaho, kahan kab haara?
Kshamasheel ho ripu-samaksh
Tum huye vineet jitna hi
Dusht Kauravon ne tumko
Kayar samjha utna hi.`
    },
    excerpt: {
        hi: "'क्षमा, दया, तप, त्याग, मनोबल सबका लिया सहारा...",
        en: "'Forgiveness, compassion, penance, sacrifice, morale, took support from all...'"
    },
    author: authors[7],
    type: 'Poem',
    moods: ['Veer', 'Darshanik'],
    coverImageUrl: PlaceHolderImages.find(img => img.id === 'sahitya-9')?.imageUrl || '',
    views: 350,
    likes: 150,
    createdAt: '2024-05-20T10:00:00Z',
    status: 'Published',
    audioReadingMode: 'Single'
  }
];

export const heroContent: Sahitya[] = mockSahitya.slice(0, 3);

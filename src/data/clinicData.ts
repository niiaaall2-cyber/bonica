/**
 * Bonica — site content.
 * Everything the clinic may want to edit lives in this file.
 * Fields marked TODO are left empty on purpose: the UI hides them until real details are supplied.
 */

export const img = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const clinic = {
  name: 'Bonica',
  fullName: 'Bonica Aesthetic Clinic',
  descriptor: 'Ayurvedic Skin & Hair Clinic',
  doctor: 'Dr. Jasla P',
  doctorRole: 'Ayurvedic Physician',
  phone: '+919847291010',
  phoneDisplay: '+91 98472 91010',
  whatsapp: '919847291010',
  email: 'bonicaaestheticclinic@gmail.com',
  hours: 'Monday – Saturday',
  hoursNote: 'By appointment only',
  address: 'SkyMall, Edarikode, Kottakkal, Keralam 676501',
  mapsUrl: 'https://maps.app.goo.gl/NsF7UK16GLdip1fDA',
  // TODO: add credentials once confirmed by Dr. Jasla P, e.g. ['BAMS', 'Reg. No. 12345 — TCMC']
  credentials: [] as string[],
};

// TODO: add each doctor's role, qualifications and bio once supplied by the clinic (each is shown only when filled in).
// bio: one or more short paragraphs, e.g. ['First paragraph.', 'Second paragraph.']
export interface Doctor {
  id: string;
  name: string;
  role: string;
  photo: string;
  bio: string[];
  interests: string[];
  closing?: string;
  /** Years of experience shown as a badge on the portrait, e.g. { years: 10, plus: true } */
  experience?: { years: number; plus?: boolean };
}

export const doctors: Doctor[] = [
  {
    id: 'jasla',
    name: 'Dr. Jasla P',
    role: 'Ayurvedic Physician · Skin & Hair Care Specialist · Postnatal Care',
    photo: '/team/dr-jasla-p.jpg',
    experience: { years: 10, plus: true },
    bio: [
      'Dr. Jasla is a qualified Ayurvedic physician with **over 10 years** of professional experience across various reputed medical institutions. With a special interest in skin and hair care, she is passionate about providing holistic, personalised Ayurvedic healthcare.',
      'She believes in combining the wisdom of traditional Ayurveda with a patient-centred approach to support natural beauty, overall well-being and healthy living.',
    ],
    interests: ['Skin health', 'Hair and scalp care', 'Postnatal wellness'],
    closing:
      'With her experience, dedication and compassionate approach, Dr. Jasla is committed to helping each patient achieve long-term wellness through personalised Ayurvedic care.',
  },
  {
    id: 'farshana',
    name: 'Dr. Farshana Kuniyil',
    role: 'BAMS · Ayurvedic Physician',
    photo: '/team/dr-farsana.jpg',
    experience: { years: 7 },
    bio: [
      'Dr. Farshana Kuniyil is a dedicated Ayurvedic physician with **7 years** of clinical experience, committed to holistic, patient-centred care through the principles of Ayurveda.',
      'With a strong interest in traditional Ayurvedic healing, preventive medicine and holistic wellness, she focuses on understanding each patient’s health concerns and providing a personalised treatment approach.',
    ],
    interests: [
      'Lifestyle disorders',
      'Skin and hair conditions',
      'Musculoskeletal and joint disorders',
      'Digestive and gastrointestinal disorders',
      'Women’s health and wellness',
      'Preventive healthcare and lifestyle management',
    ],
    closing:
      'She integrates classical Ayurvedic wisdom with a compassionate, practical approach, emphasising individualised treatment, healthy lifestyle practices and overall well-being.',
  },
];

export const whatsappLink = (text: string) =>
  `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(text)}`;

export const images = {
  hero: '1767884022240-b91fb555495a',
  heroAlt: 'Woman with eyes closed, touching her face in warm natural light',
  leaf: '1561058123-af961c9cfb94',
  doctor: '1765691622563-a57c825c8223',
  closing: '1768729340804-dd94f6dd612e',
};

export const concerns = {
  skin: [
    'Acne and breakouts',
    'Pigmentation and melasma',
    'Eczema and dermatitis',
    'Dull, uneven texture',
    'Early signs of ageing',
  ],
  hair: [
    'Hair fall and thinning',
    'Dandruff and itchy scalp',
    'Premature greying',
    'Dry or flaking scalp',
    'Shedding after stress or illness',
  ],
};

export interface Treatment {
  id: string;
  title: string;
  summary: string;
  body: string;
  method: string;
  includes: string[];
  image: string;
  imageAlt: string;
}

export const treatments: Treatment[] = [
  {
    id: 'consultation',
    title: 'Consultation',
    summary: 'Where every plan starts.',
    body: 'A one-to-one appointment with Dr. Jasla P. We look at your skin or scalp, but also at sleep, digestion, diet, stress and medical history — the things that usually decide whether a treatment works.',
    method: 'Prakriti (constitution) and Vikriti (current imbalance) assessment, pulse examination and a review of your daily routine.',
    includes: ['Constitution assessment', 'Diet & routine guidance', 'Prescription, if needed'],
    image: '1785248197578-62b9b9ef2338',
    imageAlt: 'Wooden cabinet of glass jars filled with dried herbs',
  },
  {
    id: 'skin',
    title: 'Skin therapy',
    summary: 'For acne, pigmentation, eczema and dull skin.',
    body: 'Topical treatments and internal medicines prescribed together, so the skin is calmed on the surface while the cause is addressed underneath. No bleaching agents, no aggressive peels.',
    method: 'Herbal lepas (medicated pastes), herbal steam and classical oils, paired with blood-purifying internal formulations.',
    includes: ['Herbal lepas', 'Herbal steam', 'Classical oils', 'Internal medicines'],
    image: '1693004927824-f2623bbedc8b',
    imageAlt: 'Close-up of a woman applying cream to her cheek',
  },
  {
    id: 'hair',
    title: 'Hair & scalp therapy',
    summary: 'For hair fall, dandruff, greying and scalp conditions.',
    body: 'Hair problems are rarely just about the hair. We treat the scalp directly and support the body from within, with a plan you can keep up at home between visits.',
    method: 'Shiro-abhyanga (medicated oil head massage), herbal scalp packs and internal rejuvenating medicines.',
    includes: ['Medicated oil head massage', 'Herbal scalp packs', 'Internal medicines'],
    image: '1747398690600-ffe8ecda9df1',
    imageAlt: 'A wooden comb drawn through long dark hair',
  },
  {
    id: 'medicines',
    title: 'Ayurvedic medicines',
    summary: 'Classical formulations, prescribed and dispensed here.',
    body: 'Lasting change in skin and hair usually needs support from within. Medicines are prescribed after consultation and adjusted as you progress.',
    method: 'Classical kashayams, arishtams, ghritams and churnams, prepared according to the Ayurvedic pharmacopoeia.',
    includes: ['Kashayams', 'Arishtams', 'Ghritams', 'Churnams'],
    image: '1768729340804-dd94f6dd612e',
    imageAlt: 'Hands grinding ingredients in a small bowl',
  },
];

export const steps = [
  {
    title: 'Consult',
    body: 'Meet Dr. Jasla P and talk through your skin or hair concern.',
  },
  {
    title: 'Understand',
    body: 'Your constitution and current imbalance are assessed.',
  },
  {
    title: 'Treat',
    body: 'A plan combining therapy, medicines and guidance on diet and routine.',
  },
  {
    title: 'Review',
    body: 'Follow-up visits as needed to adjust your plan.',
  },
];

export interface Product {
  id: string;
  type: string;
  name: string;
  subtitle?: string;
  description: string;
  size: string;
  price?: string;
  image: string;
  imageAlt: string;
}

export const products: Product[] = [
  {
    id: 'vitamin-c-serum',
    type: 'Skin',
    name: 'Vitamin C Face Serum',
    subtitle: '10% Vitamin C',
    description: 'A lightweight daily face serum with 10% vitamin C.',
    size: '30 ml',
    price: '₹240',
    image: '/products/vitamin-c-serum.jpg',
    imageAlt: 'Bonica 10% Vitamin C Face Serum in an amber dropper bottle',
  },
  {
    id: 'varnyah',
    type: 'Skin',
    name: 'Varnyah',
    subtitle: 'Varnyachoornam',
    description: 'A classical Ayurvedic herbal powder for the skin.',
    size: '50 g',
    price: '₹180',
    image: '/products/varnyah.jpg',
    imageAlt: 'Bonica Varnyah herbal powder jar with saffron and flowers',
  },
  {
    id: 'hair-growth-serum',
    type: 'Hair',
    name: 'Hair Growth Serum',
    description: 'With rosemary, bhringaraj, Anagain™, Procapil™, hibiscus and brahmi.',
    size: '200 ml',
    price: '₹599',
    image: '/products/hair-growth-serum.jpg',
    imageAlt: 'Bonica Hair Growth Serum bottle and box with rosemary and hibiscus',
  },
];

export const faqs = [
  {
    q: 'Do I need a consultation before starting treatment?',
    a: 'Yes. Every treatment and medicine at Bonica is prescribed for the individual, so the first step is always a consultation with Dr. Jasla P.',
  },
  {
    q: 'How soon will I see results?',
    a: 'Results vary from person to person. Dr. Jasla P will discuss what to expect for your concern at your consultation.',
  },
  {
    q: 'Can I take Ayurvedic medicines alongside my current medication?',
    a: 'Please tell us about any medicines you are currently taking during your consultation, so your treatment can be planned safely.',
  },
  {
    q: 'Do you use chemical peels or bleaching agents?',
    a: 'No. Treatments use herbal pastes, medicated oils and classical formulations only.',
  },
  {
    q: 'How do I book?',
    a: 'Send a request through this site, message us on WhatsApp or call. We will confirm a time with you directly.',
  },
];

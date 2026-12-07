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
  descriptor: 'Aesthetic & Ayurvedic Clinic',
  doctor: 'Dr. Jasla P',
  doctorRole: 'Ayurvedic Physician',
  phone: '+919847291010',
  phoneDisplay: '+91 98472 91010',
  whatsapp: '919847291010',
  // Handle from the clinic brochure (same on Instagram, Facebook and X)
  instagram: 'https://www.instagram.com/bonica_aesthetic_clinic/',
  socialHandle: '@bonica_aesthetic_clinic',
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
  /** Degrees as the doctor writes them, e.g. 'BAMS, DAC, PGDCC' */
  qualifications?: string;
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
    qualifications: 'BAMS, DAC, PGDCC',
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
    qualifications: 'BAMS',
    role: 'Ayurvedic Physician',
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
    'Acne scars and marks',
    'Pigmentation and sun damage',
    'Open pores and blackheads',
    'Dull, uneven skin tone',
    'Fine lines and early ageing',
  ],
  hair: [
    'Hair fall and thinning',
    'Dandruff and itchy scalp',
    'Dry, frizzy or damaged hair',
    'Oily scalp',
    'Weak, slow-growing hair',
  ],
};

export interface TreatmentItem {
  name: string;
  description: string;
  image?: string;
}

export interface TreatmentCategory {
  id: string;
  title: string;
  summary: string;
  note?: string;
  image: string;
  imageAlt: string;
  items: TreatmentItem[];
}

// Source: Bonica clinic brochure. Descriptions are kept factual and free of guaranteed results.
export const treatmentCategories: TreatmentCategory[] = [
  {
    id: 'face',
    title: 'Face & skin',
    summary: 'Professional facial treatments for clearer, smoother, healthier-looking skin.',
    image: '/treatments/hydrafacial.jpg',
    imageAlt: 'Hydrafacial treatment being performed on a client',
    items: [
      {
        name: 'Hydrafacial',
        description:
          'Cleanses, exfoliates and hydrates the skin with nourishing serums. Helps unclog pores and improve the look of dullness, uneven tone, acne marks and fine lines — with no downtime.',
      },
      {
        name: 'Chemical peel',
        description:
          'Gently removes the outer layer of dull, stressed skin to reveal fresher skin beneath. The strength is chosen for your skin, and peels can help with uneven tone, sun damage and acne scars.',
      },
      {
        name: 'Galvanic facial',
        description:
          'A non-invasive facial that uses a mild electric current to carry skincare ingredients deeper into the skin. Cleanses, hydrates and refreshes, and is suitable for most skin types — including acne-prone skin.',
      },
      {
        name: 'Laser skin facial',
        description:
          'A gentle laser facial that targets sun spots, enlarged pores and dullness for brighter, more even-looking skin.',
      },
      {
        name: 'Microdermabrasion',
        description:
          'A non-surgical exfoliation that lifts away dead skin cells, leaving the surface smoother and softer. Can help with marks, scars and sun damage.',
      },
      {
        name: 'Acne care',
        description:
          'Acne is one of the most common skin concerns and is often linked to hormones, diet, stress and genetics. We assess the cause and plan treatment for both active acne and the marks it leaves.',
      },
      {
        name: 'Microneedling',
        description:
          'Fine needles create tiny micro-channels in the skin to prompt the body’s natural healing response. Used for acne scars, pigmentation, open pores and fine lines.',
      },
      {
        name: 'PRP for skin',
        description:
          'Platelet-rich plasma prepared from a small sample of your own blood, then applied to the face. Used for dullness, uneven tone and acne scars. Sessions are spaced a few weeks apart over a course.',
      },
      {
        name: 'Glutathione IV',
        description:
          'An intravenous infusion of glutathione, an antioxidant naturally produced by the body. Chosen for skin brightness and overall well-being. Given at the clinic under medical supervision, after an assessment of your health.',
      },
    ],
  },
  {
    id: 'hair',
    title: 'Hair & scalp',
    summary: 'Ayurvedic and natural treatments to strengthen hair and care for the scalp.',
    image: '1747398690600-ffe8ecda9df1',
    imageAlt: 'A wooden comb drawn through long dark hair',
    items: [
      {
        name: 'Leech therapy',
        description:
          'A classical Ayurvedic therapy where medicinal leeches are applied to specific areas to improve blood flow and remove impurities. Used for hair fall, varicose veins, skin conditions and localised pain. Carried out at the clinic under sterile conditions.',
      },
      {
        name: 'Herbal hair packs',
        description:
          'Packs made with herbs such as amla and bhringraj — long valued in Ayurveda for supporting healthy hair and reducing hair fall.',
      },
      {
        name: 'Hair masks & deep conditioning',
        description:
          'Concentrated treatments that nourish hair more deeply than regular conditioners, chosen for your hair type — dry, oily, frizzy, damaged or dandruff-prone.',
      },
      {
        name: 'Henna treatment',
        description:
          'Pure henna to soften and condition the hair naturally, without roughening or stripping the cuticle.',
      },
      {
        name: 'GFC — Growth Factor Concentrate',
        description:
          'A hair treatment that uses concentrated growth factors drawn from a small sample of your own blood. The growth factors are prepared and applied to the scalp to strengthen the follicles and support regrowth. Often chosen for hair thinning and early hair loss.',
      },
      {
        name: 'Exmos GFC',
        description:
          'A specialised growth factor concentrate for hair, prepared with the Exmos kit for a higher yield of growth factors. Same principle as standard GFC, with a stronger preparation.',
      },
      {
        name: 'PRP for hair',
        description:
          'Platelet-rich plasma prepared from your own blood and applied to the scalp. Used for hair fall and thinning. Sessions are spaced a few weeks apart over a course.',
      },
      {
        name: 'Microneedling for the scalp',
        description:
          'Fine needles create tiny micro-channels in the scalp, supporting hair growth by improving blood flow to the follicles. Often combined with GFC or PRP.',
      },
    ],
  },
  {
    id: 'ayurveda',
    title: 'Ayurvedic therapies',
    summary: 'Classical Kerala therapies for relaxation, recovery and overall well-being.',
    note: 'Panchakarma, yoga and meditation are also available — ask us for details.',
    image: '1544161515-4ab6ce6db874',
    imageAlt: 'Abhyangam oil massage',
    items: [
      {
        name: 'Abhyangam',
        description: 'A full-body massage with warm herbal oils.',
        image: '1544161515-4ab6ce6db874',
      },
      {
        name: 'Shirodhara',
        description: 'A steady stream of warm medicated oil poured over the forehead — deeply calming.',
        image: '/treatments/shirodhara.jpg',
      },
      {
        name: 'Navara Kizhi',
        description: 'Massage with warm poultices of navara rice cooked in milk and herbs.',
        image: '/treatments/navara-kizhi.jpg',
      },
      {
        name: 'Pizhichil',
        description: 'Warm medicated oil poured over the body with a gentle, rhythmic massage.',
        image: '/treatments/pizhichil.jpg',
      },
      {
        name: 'Elakizhi',
        description: 'Massage with warm poultices of fresh medicinal leaves.',
        image: '/treatments/elakizhi.jpg',
      },
      {
        name: 'Naranga Kizhi',
        description: 'Massage with warm poultices of lemon and herbs.',
        image: '/treatments/naranga-kizhi.jpg',
      },
      {
        name: 'Hijama (cupping) therapy',
        description:
          'A traditional therapy where small cups create gentle suction on the skin to draw out stagnant blood and improve circulation. Used for pain relief, muscle tension, inflammation and general well-being. Carried out at the clinic under hygienic conditions.',
      },
    ],
  },
  {
    id: 'clinics',
    title: 'Specialist clinics',
    summary: 'Dedicated consultations for conditions that need focused, ongoing care.',
    image: '1758691462071-757bca955439',
    imageAlt: 'A private consultation between doctor and patient',
    items: [
      {
        name: 'Varicose vein clinic',
        description:
          'A dedicated consultation for varicose veins — the enlarged, twisted veins that often appear on the legs. Treatment combines Ayurvedic therapies such as leech therapy and medicated oil applications with guidance on lifestyle and diet. Early care helps prevent the condition from progressing.',
      },
      {
        name: 'Piles clinic',
        description:
          'Dedicated care for piles (haemorrhoids) through Ayurvedic management. Consultation includes an assessment of the grade and symptoms, followed by a treatment plan using classical medicines, local applications and dietary guidance.',
      },
    ],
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
    q: 'Which treatment is right for me?',
    a: 'We recommend starting with a consultation. Your skin, hair or health concern is assessed first, so the treatment you receive suits you.',
  },
  {
    q: 'Do you offer both aesthetic treatments and Ayurveda?',
    a: 'Yes. Alongside classical Ayurvedic therapies, we offer modern facial treatments such as Hydrafacial, chemical peels, galvanic facials, laser skin facials and microdermabrasion.',
  },
  {
    q: 'How soon will I see results?',
    a: 'Results vary from person to person and depend on the treatment. The doctor will discuss what to expect for your concern at your consultation.',
  },
  {
    q: 'Can I take Ayurvedic medicines alongside my current medication?',
    a: 'Please tell us about any medicines you are currently taking during your consultation, so your treatment can be planned safely.',
  },
  {
    q: 'How do I book?',
    a: 'Send a request through this site, message us on WhatsApp or call. We will confirm a time with you directly.',
  },
]

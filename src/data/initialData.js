// =========================================================================
// SCHOOL CONSTANTS & INITIAL DATA (SEKANI KINDERGARTEN PORTAL)
// =========================================================================
export const CLASSROOMS = [
  {
    id: 'daisies',
    name: 'Daisies House',
    level: 'Baby Class (9m – 2 yrs)',
    teacher: 'Miss Chirwa',
    total: 12,
    accent: '#C40911',
  },
  {
    id: 'dandelions',
    name: 'Dandelions House',
    level: 'Toddler Class (2 – 3 yrs)',
    teacher: 'Mrs. Gondwe',
    total: 16,
    accent: '#5C00DF',
  },
  {
    id: 'dianthus',
    name: 'Dianthus House',
    level: 'Top Class (3 – 4 yrs)',
    teacher: 'Mrs. Kamanga',
    total: 16,
    accent: '#1524E1',
  },
  {
    id: 'daffodils',
    name: 'Daffodils House',
    level: 'Reception (4 – 5 yrs)',
    teacher: 'Mrs. Mhone',
    total: 16,
    accent: '#5C00DF',
  },
];

export const INITIAL_STUDENTS = [
  {
    id: 's1',
    name: 'Chimwemwe Banda',
    classId: 'dandelions',
    guardianName: 'Grace Banda',
    guardianPhone: '0999412880',
    loginPin: '4821',
    allergy: 'Peanuts',
    status: 'in',
    checkInTime: '07:45 AM',
    qrCode: 'SEK-2026-CB01',
    pickups: [
      { id: 'p1', name: 'Grace Banda', relation: 'Mother', idNumber: 'MW-8841920' },
      { id: 'p2', name: 'Kondwani Banda', relation: 'Father', idNumber: 'MW-7729104' },
      { id: 'p3', name: 'Auntie Tawonga', relation: 'Verified Aunt', idNumber: 'MW-6610293' },
    ],
  },
  {
    id: 's2',
    name: 'Tadala Nyirenda',
    classId: 'daisies',
    guardianName: 'Chisomo Nyirenda',
    guardianPhone: '0888310445',
    loginPin: '7392',
    allergy: 'None',
    status: 'in',
    checkInTime: '08:05 AM',
    qrCode: 'SEK-2026-TN02',
    pickups: [
      { id: 'p4', name: 'Chisomo Nyirenda', relation: 'Mother', idNumber: 'MW-5519201' },
      { id: 'p5', name: 'Mphatso Nyirenda', relation: 'Father', idNumber: 'MW-5519202' },
    ],
  },
  {
    id: 's3',
    name: 'Zione Phiri',
    classId: 'daffodils',
    guardianName: 'Thokozani Phiri',
    guardianPhone: '0991204771',
    loginPin: '5614',
    allergy: 'Dairy',
    status: 'out',
    checkInTime: 'Not arrived yet',
    qrCode: 'SEK-2026-ZP03',
    pickups: [
      { id: 'p6', name: 'Thokozani Phiri', relation: 'Mother', idNumber: 'MW-4410928' },
      { id: 'p7', name: 'Sekani School Bus', relation: 'School Transport', idNumber: 'BUS-LLW-01' },
    ],
  },
];

export const INITIAL_FEED = [
  {
    id: 'f1',
    studentId: 's1',
    type: 'meal',
    title: 'Packed Lunchbox Finished',
    description: 'Finished home-packed porridge & banana slices happily. Drank full water bottle.',
    time: '10:35 AM',
    author: 'Mrs. Gondwe',
  },
  {
    id: 'f2',
    studentId: 's1',
    type: 'learning',
    title: 'Montessori & Zoology Corner',
    description: 'Practiced pouring transfers and explored tortoise & rabbit care in Zoology Corner.',
    time: '09:40 AM',
    author: 'Mrs. Gondwe',
  },
  {
    id: 'f3',
    studentId: 's2',
    type: 'nap',
    title: 'Morning Nap on Sekani Fleece Cot',
    description: 'Slept peacefully for 55 minutes using school-provided bed & fleece blanket.',
    time: '10:15 AM',
    author: 'Miss Chirwa',
  },
];

export const QUICK_TEMPLATES = [
  {
    id: 'qt1',
    type: 'meal',
    label: 'Packed Lunch Eaten',
    title: 'Home-Packed Lunchbox Finished',
    description: 'Ate packed food well and finished drinking water.',
  },
  {
    id: 'qt2',
    type: 'nap',
    label: 'Afternoon Nap',
    title: 'Restful Naptime',
    description: 'Rested comfortably on Sekani-provided cot & fleece blanket.',
  },
  {
    id: 'qt3',
    type: 'learning',
    label: 'Cambridge / Montessori',
    title: 'Cambridge & Montessori Work Cycle',
    description: 'Engaged wonderfully in sensorial, phonics, and hands-on discovery.',
  },
  {
    id: 'qt4',
    type: 'health',
    label: 'Gardening & Play',
    title: 'Gardening Corner & Outdoor Play',
    description: 'Watered seedlings in the Gardening Corner and enjoyed outdoor playground time.',
  },
];

export const DAILY_SCHEDULE = [
  { time: '07:30 – 08:30', title: 'Warm Welcome & Free Montessori Choice', note: 'Gate QR check-in & morning health check' },
  { time: '08:30 – 09:00', title: 'Morning Packed Snack Time', note: 'Learners enjoy home-packed breakfast/snacks' },
  { time: '09:00 – 10:30', title: 'Cambridge & Montessori Work Block', note: 'Phonics, numeracy, sensorial & creative arts' },
  { time: '10:30 – 11:30', title: 'Zoology & Gardening Corner Discovery', note: 'Outdoor playground, nature & agriculture care' },
  { time: '11:30 – 12:30', title: 'Packed Lunchbox & Hygiene Routine', note: 'Handwashing & home-packed lunch with teachers' },
  { time: '12:30 – 14:00', title: 'Quiet Naptime / Story & Music', note: 'Beds & fleece blankets provided by Sekani' },
];

export const CAMBRIDGE_PROGRESS = [
  { area: 'Communication, Language & Literacy', level: 'Confident', note: 'Enjoys phonics sounds & story circle' },
  { area: 'Mathematics & Sensorial', level: 'Developing', note: 'Counts 1–15 with Montessori beads' },
  { area: 'Personal, Social & Emotional', level: 'Confident', note: 'Shows kindness, sharing & independence' },
  { area: 'Understanding the World (Zoology/Garden)', level: 'Confident', note: 'Curious about plants & small animals' },
  { area: 'Physical Development & Creative Arts', level: 'Developing', note: 'Strong fine-motor grip & painting skills' },
];

export const INITIAL_STAFF = [
  {
    id: 'st1',
    name: 'Miss Chirwa',
    role: 'Lead Educator • Daisies House (9m–2y)',
    phone: '0999111222',
    loginPin: '2104',
    qualification: 'Diploma in Early Childhood Development • Pediatric First Aid',
    bio: 'Nurturing Sekani’s youngest babies with gentle sensory play, safe routines, and warm communication.',
    photoUrl: '',
  },
  {
    id: 'st2',
    name: 'Mrs. Gondwe',
    role: 'Senior Educator • Dandelions House (2–3y)',
    phone: '0888222333',
    loginPin: '3418',
    qualification: 'Montessori & Cambridge Early Years Certified (7 yrs exp.)',
    bio: 'Passionate about toddler independence, potty-training support, language growth, and joyful curiosity.',
    photoUrl: '',
  },
  {
    id: 'st3',
    name: 'Mrs. Kamanga',
    role: 'Lead Educator • Dianthus House (3–4y)',
    phone: '0991333444',
    loginPin: '4927',
    qualification: 'B.Ed Early Childhood Education • Phonics Specialist',
    bio: 'Guides learners through Cambridge phonics, numeracy foundations, and collaborative social play.',
    photoUrl: '',
  },
  {
    id: 'st4',
    name: 'Mrs. Mhone',
    role: 'Reception Lead • Daffodils House (4–5y)',
    phone: '0881444555',
    loginPin: '6185',
    qualification: 'Cambridge Primary Readiness & Montessori Lead (9 yrs exp.)',
    bio: 'Prepares Reception graduates for confident transition into primary school with strong character values.',
    photoUrl: '',
  },
];

export const TERM_CALENDAR = [
  { term: 'Term 2 Opening Day', date: 'Monday, 12 January 2026', detail: 'All 4 Flower Houses open at 07:30 AM' },
  { term: 'Lilongwe Wildlife Centre Trip', date: 'Friday, 27 February 2026', detail: 'Dandelions, Dianthus & Daffodils excursion' },
  { term: 'Mid-Term Break', date: '5 – 6 March 2026', detail: 'School closed; resumes Monday 9 March' },
  { term: 'Parents Open Day & Progress Review', date: 'Friday, 27 March 2026', detail: 'Cambridge & Montessori portfolio showcase' },
  { term: 'Term 2 Closing & Easter Break', date: 'Thursday, 2 April 2026', detail: 'Half-day dismissal at 12:00 PM' },
];

export const INITIAL_ACTIVITIES = [
  {
    id: 'act1',
    title: 'Lilongwe Wildlife Centre Nature Trip',
    category: 'Excursion',
    date: 'Fri, 27 Feb • 08:30 AM',
    location: 'Kenyatta Drive, Lilongwe',
    description: 'Guided conservation walk connecting with our Zoology Corner lessons. Pack a water bottle & lunchbox.',
    feeMWK: 15000,
    requiresPayment: true,
    approvedBy: [],
  },
  {
    id: 'act2',
    title: 'Junior Gardening & Planting Day',
    category: 'Co-Curricular',
    date: 'Wed, 18 Feb • 10:00 AM',
    location: 'Sekani Gardening Corner, Area 3/028',
    description: 'Hands-on vegetable and flower planting with Sekani staff. No extra fee required.',
    feeMWK: 0,
    requiresPayment: false,
    approvedBy: ['s1'],
  },
];

export const UNIFORM_ITEMS = [
  {
    id: 'u1',
    name: 'Sekani Purple Polo Shirt',
    desc: 'Embroidered Sekani Tree crest • Breathable cotton',
    priceMWK: 18500,
    sizes: ['2-3Y', '3-4Y', '4-5Y'],
  },
  {
    id: 'u2',
    name: 'Sekani Red Sports & PE Kit',
    desc: 'T-shirt & shorts for playground & sports days',
    priceMWK: 24000,
    sizes: ['2-3Y', '3-4Y', '4-5Y'],
  },
  {
    id: 'u3',
    name: 'Sekani Sun Hat (Corporate Blue)',
    desc: 'Wide-brim outdoor protection for Garden & Playground',
    priceMWK: 9500,
    sizes: ['One Size'],
  },
  {
    id: 'u4',
    name: 'Sekani Fleece Hoodie',
    desc: 'Warm morning layer for Lilongwe cool season',
    priceMWK: 28000,
    sizes: ['2-3Y', '3-4Y', '4-5Y'],
  },
];

export const INITIAL_FEES = [
  {
    id: 'inv1',
    studentId: 's1',
    title: 'Term 2 Tuition & Learning Materials',
    category: 'Tuition',
    term: 'Term 2 • 2026',
    amountMWK: 285000,
    status: 'Paid',
    method: 'Bank Transfer',
    ref: 'NB2601149921',
    date: '14 Jan 2026',
    proofUrl: '',
  },
  {
    id: 'inv2',
    studentId: 's2',
    title: 'Co-Curricular & Zoology Corner Levy',
    category: 'Excursion / Levy',
    term: 'Term 2 • 2026',
    amountMWK: 25000,
    status: 'Pending',
    method: 'Bank Transfer / Office Cash',
    ref: 'DUE-T2-02',
    date: 'Due 28 Feb 2026',
    proofUrl: '',
  },
  {
    id: 'inv3',
    studentId: 's3',
    title: 'School Bus Transport (Term 2)',
    category: 'Transport',
    term: 'Term 2 • 2026',
    amountMWK: 95000,
    status: 'Pending Verification',
    method: 'Bank Transfer',
    ref: 'NB-8839201',
    date: '22 Jan 2026',
    proofUrl: '',
  },
];

export const INITIAL_EXPENSES = [
  {
    id: 'exp1',
    title: 'ESCOM Electricity Prepaid Units',
    category: 'Utilities',
    amountMWK: 65000,
    date: '18 Jan 2026',
    method: 'Airtel Money',
    status: 'Approved & Paid',
    loggedBy: 'Finance Officer',
    receiptUrl: '',
  },
  {
    id: 'exp2',
    title: 'Montessori Wooden Beads & Art Supplies',
    category: 'Classroom Supplies',
    amountMWK: 145000,
    date: '20 Jan 2026',
    method: 'Bank Transfer',
    status: 'Pending Director Approval',
    loggedBy: 'Finance Officer',
    receiptUrl: '',
  },
  {
    id: 'exp3',
    title: 'Zoology Corner Rabbit & Tortoise Feed',
    category: 'Zoology & Garden',
    amountMWK: 22000,
    date: '21 Jan 2026',
    method: 'Petty Cash',
    status: 'Approved & Paid',
    loggedBy: 'Finance Officer',
    receiptUrl: '',
  },
];

export const INITIAL_MARKETPLACE_ADS = [
  {
    id: 'ad1',
    businessName: "Grace's Homemade Cakes",
    ownerName: 'Grace Banda (Dandelions Parent)',
    category: 'Food & Baking',
    plan: 'Featured',
    baseMWK: 30000,
    extraItems: 0,
    totalMWK: 30000,
    phone: '0999412880',
    description: 'Fresh custom birthday cakes, cupcakes & school party platters baked in Area 3.',
    paymentMethod: 'Airtel Money',
    paymentRef: 'AM260199442',
    status: 'Active',
    photoUrl: '',
  },
  {
    id: 'ad2',
    businessName: 'Chisomo Little Steps Tutoring',
    ownerName: 'Chisomo Nyirenda (Daisies Parent)',
    category: 'Tutoring & Care',
    plan: 'Standard',
    baseMWK: 15000,
    extraItems: 0,
    totalMWK: 15000,
    phone: '0888310445',
    description: 'Gentle weekend phonics & reading readiness sessions for ages 4–7 in Lilongwe.',
    paymentMethod: 'TNM Mpamba',
    paymentRef: 'MP8812045',
    status: 'Active',
    photoUrl: '',
  },
];

export const MARKETPLACE_CATEGORIES = [
  'All',
  'Food & Baking',
  'Kids & Clothing',
  'Tutoring & Care',
  'Health & Beauty',
  'Transport & Auto',
  'Services',
];

export const PAYMENT_CHANNELS = [
  'Airtel Money (SEKANI01)',
  'TNM Mpamba (440912)',
  'Bank Transfer',
  'Cash at Office',
];

export const EXPENSE_CATEGORIES = [
  'Utilities',
  'Classroom Supplies',
  'Zoology & Garden',
  'Fuel & Bus Maintenance',
  'Petty Cash',
  'Repairs & Maintenance',
];

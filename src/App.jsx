import React, { useState, useEffect, useRef } from 'react';
import {
  Bell,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  CreditCard,
  Download,
  FileText,
  Heart,
  Home,
  Info,
  KeyRound,
  Lock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Pill,
  Plus,
  QrCode,
  Send,
  Shield,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Trash2,
  Upload,
  UserCheck,
  Users,
  Utensils,
  Wifi,
  WifiOff,
  X,
  AlertTriangle,
  CalendarOff,
  Camera,
  BookOpen,
  Award,
  Megaphone,
  UserPlus,
  Wallet,
  TrendingUp,
  Receipt,
  CheckSquare,
  FileSpreadsheet,
  Eye,
  EyeOff,
  RefreshCw,
} from 'lucide-react';
import { initializeApp } from 'firebase/app';
import {
  initializeFirestore,
  persistentLocalCache,
  persistentMultipleTabManager,
  doc,
  setDoc,
  onSnapshot,
} from 'firebase/firestore';
import { getAuth, signInAnonymously } from 'firebase/auth';

// =========================================================================
// FIREBASE LIVE CONFIGURATION (sekani-kindergarten)
// =========================================================================
const firebaseConfig = {
  apiKey: "AIzaSyCqFTvrT_PO2JCmoRI68BsLJrmu7DIetvo",
  authDomain: "sekani-kindergarten.firebaseapp.com",
  projectId: "sekani-kindergarten",
  storageBucket: "sekani-kindergarten.firebasestorage.app",
  messagingSenderId: "866351687887",
  appId: "1:866351687887:web:00716bfefe76a18c6f2fba",
  measurementId: "G-3306V27DSX"
};

let db = null;
let auth = null;
try {
  const firebaseApp = initializeApp(firebaseConfig);
  db = initializeFirestore(firebaseApp, {
    localCache: persistentLocalCache({
      tabManager: persistentMultipleTabManager(),
    }),
  });
  auth = getAuth(firebaseApp);
} catch (err) {
  console.warn('Firebase initialization fallback to local mode:', err);
}

const generateFourDigitPin = () => String(Math.floor(1000 + Math.random() * 9000));

// =========================================================================
// SCHOOL CONSTANTS & INITIAL DATA (SEKANI KINDERGARTEN PORTAL)
// =========================================================================
const CLASSROOMS = [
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

const INITIAL_STUDENTS = [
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

const INITIAL_FEED = [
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

const QUICK_TEMPLATES = [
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

const DAILY_SCHEDULE = [
  { time: '07:30 – 08:30', title: 'Warm Welcome & Free Montessori Choice', note: 'Gate QR check-in & morning health check' },
  { time: '08:30 – 09:00', title: 'Morning Packed Snack Time', note: 'Learners enjoy home-packed breakfast/snacks' },
  { time: '09:00 – 10:30', title: 'Cambridge & Montessori Work Block', note: 'Phonics, numeracy, sensorial & creative arts' },
  { time: '10:30 – 11:30', title: 'Zoology & Gardening Corner Discovery', note: 'Outdoor playground, nature & agriculture care' },
  { time: '11:30 – 12:30', title: 'Packed Lunchbox & Hygiene Routine', note: 'Handwashing & home-packed lunch with teachers' },
  { time: '12:30 – 14:00', title: 'Quiet Naptime / Story & Music', note: 'Beds & fleece blankets provided by Sekani' },
];

const CAMBRIDGE_PROGRESS = [
  { area: 'Communication, Language & Literacy', level: 'Confident', note: 'Enjoys phonics sounds & story circle' },
  { area: 'Mathematics & Sensorial', level: 'Developing', note: 'Counts 1–15 with Montessori beads' },
  { area: 'Personal, Social & Emotional', level: 'Confident', note: 'Shows kindness, sharing & independence' },
  { area: 'Understanding the World (Zoology/Garden)', level: 'Confident', note: 'Curious about plants & small animals' },
  { area: 'Physical Development & Creative Arts', level: 'Developing', note: 'Strong fine-motor grip & painting skills' },
];

const INITIAL_STAFF = [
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

const TERM_CALENDAR = [
  { term: 'Term 2 Opening Day', date: 'Monday, 12 January 2026', detail: 'All 4 Flower Houses open at 07:30 AM' },
  { term: 'Lilongwe Wildlife Centre Trip', date: 'Friday, 27 February 2026', detail: 'Dandelions, Dianthus & Daffodils excursion' },
  { term: 'Mid-Term Break', date: '5 – 6 March 2026', detail: 'School closed; resumes Monday 9 March' },
  { term: 'Parents Open Day & Progress Review', date: 'Friday, 27 March 2026', detail: 'Cambridge & Montessori portfolio showcase' },
  { term: 'Term 2 Closing & Easter Break', date: 'Thursday, 2 April 2026', detail: 'Half-day dismissal at 12:00 PM' },
];

const INITIAL_ACTIVITIES = [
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

const UNIFORM_ITEMS = [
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

const INITIAL_FEES = [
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

const INITIAL_EXPENSES = [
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

const INITIAL_MARKETPLACE_ADS = [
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

const MARKETPLACE_CATEGORIES = [
  'All',
  'Food & Baking',
  'Kids & Clothing',
  'Tutoring & Care',
  'Health & Beauty',
  'Transport & Auto',
  'Services',
];

const PAYMENT_CHANNELS = [
  'Airtel Money (SEKANI01)',
  'TNM Mpamba (440912)',
  'Bank Transfer',
  'Cash at Office',
];

const EXPENSE_CATEGORIES = [
  'Utilities',
  'Classroom Supplies',
  'Zoology & Garden',
  'Fuel & Bus Maintenance',
  'Petty Cash',
  'Repairs & Maintenance',
];

// =========================================================================
// EXACT SEKANI KINDERGARTEN SVG LOGO EMBLEM
// =========================================================================
function SekaniLogo({ compact = false }) {
  if (compact) {
    return (
      <div className="w-10 h-10 rounded-2xl bg-white border border-purple-200 shadow-xs flex items-center justify-center shrink-0 p-1">
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <ellipse cx="60" cy="16" rx="5" ry="9" fill="#16A34A" />
          <ellipse cx="48" cy="12" rx="5" ry="9" transform="rotate(-25 48 12)" fill="#C40911" />
          <ellipse cx="72" cy="12" rx="5" ry="9" transform="rotate(25 72 12)" fill="#1524E1" />
          <ellipse cx="36" cy="22" rx="5" ry="9" transform="rotate(-40 36 22)" fill="#C40911" />
          <ellipse cx="84" cy="22" rx="5" ry="9" transform="rotate(40 84 22)" fill="#C40911" />
          <ellipse cx="26" cy="36" rx="5" ry="9" transform="rotate(-65 26 36)" fill="#16A34A" />
          <ellipse cx="94" cy="36" rx="5" ry="9" transform="rotate(65 94 36)" fill="#16A34A" />
          <ellipse cx="48" cy="34" rx="5" ry="9" transform="rotate(-15 48 34)" fill="#1524E1" />
          <ellipse cx="72" cy="34" rx="5" ry="9" transform="rotate(15 72 34)" fill="#C40911" />
          <ellipse cx="36" cy="44" rx="5" ry="9" transform="rotate(-35 36 44)" fill="#F97316" />
          <ellipse cx="84" cy="44" rx="5" ry="9" transform="rotate(35 84 44)" fill="#1524E1" />
          <path d="M50 86 Q54 64 32 46 Q46 54 55 62 L58 36 L62 62 Q72 54 88 46 Q66 64 70 86 Z" fill="#5C00DF" />
          <path d="M56 64 A4 4 0 0 1 64 64 L64 73 L56 73 Z" fill="#FFFFFF" />
          <line x1="60" y1="60" x2="60" y2="73" stroke="#5C00DF" strokeWidth="1.2" />
          <line x1="56" y1="67" x2="64" y2="67" stroke="#5C00DF" strokeWidth="1.2" />
          <path d="M26 88 Q36 80 48 88 Z" fill="#84CC16" />
          <path d="M72 88 Q84 80 94 88 Z" fill="#84CC16" />
          <path d="M24 92 Q42 86 60 96 Q78 86 96 92 L96 100 Q78 94 60 102 Q42 94 24 100 Z" fill="#5C00DF" />
        </svg>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center select-none">
      <svg viewBox="0 0 240 195" className="w-44 h-36">
        <ellipse cx="120" cy="28" rx="6" ry="12" fill="#16A34A" />
        <ellipse cx="105" cy="22" rx="6" ry="12" transform="rotate(-22 105 22)" fill="#C40911" />
        <ellipse cx="135" cy="22" rx="6" ry="12" transform="rotate(22 135 22)" fill="#1524E1" />
        <ellipse cx="106" cy="40" rx="6" ry="11" transform="rotate(-35 106 40)" fill="#F97316" />
        <ellipse cx="134" cy="40" rx="6" ry="11" transform="rotate(35 134 40)" fill="#F97316" />
        <ellipse cx="86" cy="34" rx="6" ry="12" transform="rotate(-32 86 34)" fill="#F97316" />
        <ellipse cx="154" cy="34" rx="6" ry="12" transform="rotate(32 154 34)" fill="#F97316" />
        <ellipse cx="70" cy="42" rx="6" ry="12" transform="rotate(-48 70 42)" fill="#C40911" />
        <ellipse cx="170" cy="42" rx="6" ry="12" transform="rotate(48 170 42)" fill="#C40911" />
        <ellipse cx="56" cy="58" rx="6" ry="12" transform="rotate(-62 56 58)" fill="#16A34A" />
        <ellipse cx="184" cy="58" rx="6" ry="12" transform="rotate(62 184 58)" fill="#16A34A" />
        <ellipse cx="44" cy="74" rx="6" ry="12" transform="rotate(-78 44 74)" fill="#F97316" />
        <ellipse cx="196" cy="74" rx="6" ry="12" transform="rotate(78 196 74)" fill="#F97316" />
        <ellipse cx="52" cy="90" rx="6" ry="11" transform="rotate(-100 52 90)" fill="#1524E1" />
        <ellipse cx="188" cy="90" rx="6" ry="11" transform="rotate(100 188 90)" fill="#1524E1" />
        <ellipse cx="48" cy="106" rx="6" ry="11" transform="rotate(-125 48 106)" fill="#C40911" />
        <ellipse cx="192" cy="106" rx="6" ry="11" transform="rotate(125 192 106)" fill="#C40911" />
        <ellipse cx="76" cy="64" rx="6" ry="11" transform="rotate(-20 76 64)" fill="#1524E1" />
        <ellipse cx="164" cy="64" rx="6" ry="11" transform="rotate(20 164 64)" fill="#1524E1" />
        <ellipse cx="94" cy="58" rx="6" ry="11" transform="rotate(-12 94 58)" fill="#1524E1" />
        <ellipse cx="146" cy="58" rx="6" ry="11" transform="rotate(12 146 58)" fill="#C40911" />
        <ellipse cx="110" cy="60" rx="6" ry="11" transform="rotate(12 110 60)" fill="#C40911" />
        <ellipse cx="132" cy="74" rx="6" ry="11" transform="rotate(24 132 74)" fill="#F97316" />
        <ellipse cx="106" cy="78" rx="6" ry="11" transform="rotate(-24 106 78)" fill="#F97316" />
        <ellipse cx="72" cy="98" rx="6" ry="11" transform="rotate(-85 72 98)" fill="#16A34A" />
        <ellipse cx="84" cy="112" rx="6" ry="11" transform="rotate(-135 84 112)" fill="#F97316" />
        <ellipse cx="156" cy="112" rx="6" ry="11" transform="rotate(135 156 112)" fill="#F97316" />
        <ellipse cx="94" cy="126" rx="6" ry="11" transform="rotate(15 94 126)" fill="#1524E1" />
        <ellipse cx="146" cy="126" rx="6" ry="11" transform="rotate(-15 146 126)" fill="#1524E1" />
        <path d="M100 156 Q108 124 88 98 Q74 82 58 76 Q78 78 96 92 Q90 74 86 60 Q98 76 108 94 L118 52 L123 94 Q134 76 148 60 Q144 74 136 92 Q156 78 182 76 Q164 82 152 98 Q132 124 140 156 Z" fill="#5C00DF" />
        <path d="M113 122 A7 7 0 0 1 127 122 L127 137 L113 137 Z" fill="#FFFFFF" />
        <line x1="120" y1="115" x2="120" y2="137" stroke="#5C00DF" strokeWidth="1.8" />
        <line x1="113" y1="127" x2="127" y2="127" stroke="#5C00DF" strokeWidth="1.8" />
        <g fill="#5C00DF">
          <circle cx="82" cy="133" r="3.2" />
          <path d="M82 137 L75 130 M82 137 L89 130 M82 137 L82 146 L76 151 M82 146 L86 152" stroke="#5C00DF" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="158" cy="133" r="3.2" />
          <path d="M158 137 L151 130 M158 137 L165 130 M158 137 L158 146 L153 152 M158 146 L164 151" stroke="#5C00DF" strokeWidth="2.8" strokeLinecap="round" />
        </g>
        <path d="M68 160 Q82 146 98 158 Z" fill="#84CC16" />
        <path d="M142 158 Q158 146 172 160 Z" fill="#84CC16" />
        <path d="M98 162 Q120 156 142 162 L120 174 Z" fill="#84CC16" />
        <path d="M66 164 Q92 154 120 175 Q148 154 174 164 L174 172 Q148 162 120 180 Q92 162 66 172 Z" fill="#5C00DF" />
        <path d="M68 176 Q92 168 118 182 Q92 178 68 182 Z" fill="#5C00DF" />
        <path d="M172 176 Q148 168 122 182 Q148 178 172 182 Z" fill="#5C00DF" />
      </svg>

      <div className="text-center -mt-2">
        <div className="text-2xl font-black tracking-wider flex items-center justify-center gap-0.5 leading-none">
          <span style={{ color: '#C40911' }}>S</span>
          <span style={{ color: '#5C00DF' }}>E</span>
          <span style={{ color: '#D9008D' }}>K</span>
          <span style={{ color: '#1524E1' }}>A</span>
          <span style={{ color: '#F97316' }}>N</span>
          <span style={{ color: '#16A34A' }}>I</span>
        </div>
        <p className="text-[11px] font-bold tracking-[0.28em] text-stone-800 mt-1">
          KINDERGARTEN
        </p>
      </div>
    </div>
  );
}

// =========================================================================
// MAIN SEKANI KINDERGARTEN APPLICATION
// =========================================================================
export default function App() {
  // Navigation & Auth States
  const [role, setRole] = useState('landing'); // 'landing' | 'parent' | 'teacher' | 'admin' | 'finance'
  const [parentTab, setParentTab] = useState('today');
  const [todaySubView, setTodaySubView] = useState('feed');
  const [teacherSubTab, setTeacherSubTab] = useState('care');
  const [adminSubTab, setAdminSubTab] = useState('overview');
  const [financeSubTab, setFinanceSubTab] = useState('income'); // 'income' | 'expenses' | 'reconcile' | 'reports'
  const [schoolInfoTab, setSchoolInfoTab] = useState('about');

  // Role Authentication & Privacy Filtering
  const [authenticatedRoles, setAuthenticatedRoles] = useState(() => {
    try {
      const saved = sessionStorage.getItem('sekani_auth_roles');
      return saved
        ? JSON.parse(saved)
        : { parent: false, teacher: false, admin: false, finance: false };
    } catch {
      return { parent: false, teacher: false, admin: false, finance: false };
    }
  });
  const [authModalRole, setAuthModalRole] = useState(null);
  const [authInput, setAuthInput] = useState('');
  const [authPinInput, setAuthPinInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [showAuthInput, setShowAuthInput] = useState(false);
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [lockoutUntil, setLockoutUntil] = useState(0);
  const [lockoutSeconds, setLockoutSeconds] = useState(0);
  const [loggedInGuardianPhone, setLoggedInGuardianPhone] = useState(() => {
    try {
      return sessionStorage.getItem('sekani_guardian_phone') || '';
    } catch {
      return '';
    }
  });
  const [selectedChildId, setSelectedChildId] = useState('s1');

  // Core Data States (Synced to Firestore)
  const [students, setStudents] = useState(INITIAL_STUDENTS);
  const [feed, setFeed] = useState(INITIAL_FEED);
  const [staffMembers, setStaffMembers] = useState(INITIAL_STAFF);
  const [activities, setActivities] = useState(INITIAL_ACTIVITIES);
  const [fees, setFees] = useState(INITIAL_FEES);
  const [expenses, setExpenses] = useState(INITIAL_EXPENSES);
  const [marketplaceAds, setMarketplaceAds] = useState(INITIAL_MARKETPLACE_ADS);
  const [shopOrders, setShopOrders] = useState([]);
  const [messages, setMessages] = useState([
    {
      id: 'm1',
      studentId: 's1',
      sender: 'Mrs. Gondwe (Teacher)',
      isTeacher: true,
      time: '08:15 AM',
      text: 'Good morning! Safe arrival confirmed. Packed lunchbox is stored safely.',
    },
  ]);
  const [medAuthorizations, setMedAuthorizations] = useState([
    {
      id: 'med1',
      studentId: 's1',
      medName: 'Calpol / Paracetamol Syrup',
      dosage: '5ml after packed lunch if fever > 37.8°C',
      authorizedBy: 'Grace Banda',
      status: 'Active • Signed',
      administeredLog: 'Not needed today',
    },
  ]);
  const [urgentBroadcast, setUrgentBroadcast] = useState(null);

  // Connectivity & Offline Queue
  const [isOnline, setIsOnline] = useState(true);
  const [cloudSynced, setCloudSynced] = useState(false);
  const [offlineQueue, setOfflineQueue] = useState([]);
  const isRemoteUpdateRef = useRef(false);

  // Teacher Mode States
  const [selectedClassId, setSelectedClassId] = useState('dandelions');
  const [teacherStudentId, setTeacherStudentId] = useState('s1');
  const [teacherNote, setTeacherNote] = useState('');
  const [teacherPhotoPreview, setTeacherPhotoPreview] = useState('');
  const [teacherReplyStudentId, setTeacherReplyStudentId] = useState('s1');
  const [teacherReplyText, setTeacherReplyText] = useState('');
  const [checkInModalStudent, setCheckInModalStudent] = useState(null);
  const [selectedCollector, setSelectedCollector] = useState('');

  // Parent Mode States
  const [newMessage, setNewMessage] = useState('');
  const [showQrModal, setShowQrModal] = useState(false);
  const [showHealthModal, setShowHealthModal] = useState(false);
  const [showAbsenceModal, setShowAbsenceModal] = useState(false);
  const [showAdmissionsModal, setShowAdmissionsModal] = useState(false);
  const [showSchoolInfoDrawer, setShowSchoolInfoDrawer] = useState(false);
  const [selectedActivityModal, setSelectedActivityModal] = useState(null);
  const [newMedName, setNewMedName] = useState('');
  const [newMedDosage, setNewMedDosage] = useState('');
  const [absenceReason, setAbsenceReason] = useState('Sick / Clinic Visit');
  const [absenceNote, setAbsenceNote] = useState('');
  const [absenceNotices, setAbsenceNotices] = useState([]);
  const [shopSubTab, setShopSubTab] = useState('uniforms'); // 'uniforms' | 'marketplace'
  const [marketCategoryFilter, setMarketCategoryFilter] = useState('All');
  const [showAdModal, setShowAdModal] = useState(false);
  const [adBizName, setAdBizName] = useState('');
  const [adCategory, setAdCategory] = useState('Food & Baking');
  const [adPlan, setAdPlan] = useState('Standard'); // 'Standard' | 'Featured'
  const [adExtraItems, setAdExtraItems] = useState(0);
  const [adPhone, setAdPhone] = useState('');
  const [adDesc, setAdDesc] = useState('');
  const [adPayMethod, setAdPayMethod] = useState('Airtel Money');
  const [adPayRef, setAdPayRef] = useState('');
  const [adPhotoUrl, setAdPhotoUrl] = useState('');
  const [cart, setCart] = useState({});
  const [selectedSizes, setSelectedSizes] = useState({
    u1: '2-3Y',
    u2: '2-3Y',
    u3: 'One Size',
    u4: '2-3Y',
  });
  const [consent, setConsent] = useState({
    photos: true,
    emergencyCare: true,
    smsAlerts: true,
  });

  // Director Admin States
  const [newStudentName, setNewStudentName] = useState('');
  const [newStudentClass, setNewStudentClass] = useState('daisies');
  const [newGuardianName, setNewGuardianName] = useState('');
  const [newGuardianPhone, setNewGuardianPhone] = useState('');
  const [newStudentAllergy, setNewStudentAllergy] = useState('None');
  const [broadcastInput, setBroadcastInput] = useState('');
  const [newStaffName, setNewStaffName] = useState('');
  const [newStaffRole, setNewStaffRole] = useState('');
  const [newStaffPhone, setNewStaffPhone] = useState('');
  const [newStaffQual, setNewStaffQual] = useState('');
  const [newStaffBio, setNewStaffBio] = useState('');
  const [newEventTitle, setNewEventTitle] = useState('');
  const [newEventFee, setNewEventFee] = useState('0');
  const [admissionChildName, setAdmissionChildName] = useState('');
  const [admissionParentPhone, setAdmissionParentPhone] = useState('');
  const [admissionHouse, setAdmissionHouse] = useState('Daisies House (9m–2y)');

  // Finance Portal States
  const [newFeeStudentId, setNewFeeStudentId] = useState('s1');
  const [newFeeTitle, setNewFeeTitle] = useState('');
  const [newFeeCategory, setNewFeeCategory] = useState('Tuition');
  const [newFeeAmount, setNewFeeAmount] = useState('');
  const [newFeeDiscount, setNewFeeDiscount] = useState('0');
  const [newExpTitle, setNewExpTitle] = useState('');
  const [newExpCategory, setNewExpCategory] = useState('Utilities');
  const [newExpAmount, setNewExpAmount] = useState('');
  const [newExpMethod, setNewExpMethod] = useState('Airtel Money (SEKANI01)');
  const [newExpReceiptUrl, setNewExpReceiptUrl] = useState('');
  const [previewImageUrl, setPreviewImageUrl] = useState('');
  const [arrearsHouseFilter, setArrearsHouseFilter] = useState('all');

  // Toast Feedback Banner
  const [toastMsg, setToastMsg] = useState('');
  const triggerToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3400);
  };

  // =========================================================================
  // FIREBASE REAL-TIME SYNC & OFFLINE PERSISTENCE
  // =========================================================================
  useEffect(() => {
    try {
      sessionStorage.setItem('sekani_auth_roles', JSON.stringify(authenticatedRoles));
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [authenticatedRoles]);

  useEffect(() => {
    if (!lockoutUntil) return;
    const tick = () => {
      const remaining = Math.max(0, Math.ceil((lockoutUntil - Date.now()) / 1000));
      setLockoutSeconds(remaining);
      if (remaining === 0) {
        setLockoutUntil(0);
        setFailedAttempts(0);
      }
    };
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [lockoutUntil]);

  useEffect(() => {
    if (!db || !auth) return;
    let unsubscribe = () => {};

    signInAnonymously(auth)
      .then(() => {
        const portalDocRef = doc(db, 'sekani_portal', 'live_state');
        unsubscribe = onSnapshot(
          portalDocRef,
          (snapshot) => {
            setCloudSynced(true);
            if (snapshot.exists()) {
              const data = snapshot.data();
              isRemoteUpdateRef.current = true;
              if (Array.isArray(data.students) && data.students.length > 0) {
                setStudents(
                  data.students.map((s) => ({
                    ...s,
                    loginPin: s.loginPin || generateFourDigitPin(),
                  }))
                );
              }
              if (Array.isArray(data.feed)) setFeed(data.feed);
              if (Array.isArray(data.staffMembers) && data.staffMembers.length > 0) {
                setStaffMembers(
                  data.staffMembers.map((st) => ({
                    ...st,
                    loginPin: st.loginPin || generateFourDigitPin(),
                  }))
                );
              }
              if (Array.isArray(data.activities)) setActivities(data.activities);
              if (Array.isArray(data.fees) && data.fees.length > 0) setFees(data.fees);
              if (Array.isArray(data.expenses)) setExpenses(data.expenses);
              if (Array.isArray(data.marketplaceAds)) setMarketplaceAds(data.marketplaceAds);
              if (Array.isArray(data.shopOrders)) setShopOrders(data.shopOrders);
              if (Array.isArray(data.messages)) setMessages(data.messages);
              if (Array.isArray(data.medAuthorizations)) setMedAuthorizations(data.medAuthorizations);
              if (Array.isArray(data.absenceNotices)) setAbsenceNotices(data.absenceNotices);
              if (data.urgentBroadcast !== undefined) setUrgentBroadcast(data.urgentBroadcast);
              setTimeout(() => {
                isRemoteUpdateRef.current = false;
              }, 120);
            }
          },
          (err) => {
            console.warn('Firestore listener warning:', err);
          }
        );
      })
      .catch((err) => {
        console.warn('Anonymous auth fallback:', err);
      });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!db || !cloudSynced || isRemoteUpdateRef.current) return;
    const portalDocRef = doc(db, 'sekani_portal', 'live_state');
    setDoc(
      portalDocRef,
      {
        students,
        feed,
        staffMembers,
        activities,
        fees,
        expenses,
        marketplaceAds,
        shopOrders,
        messages,
        medAuthorizations,
        absenceNotices,
        urgentBroadcast,
        updatedAt: new Date().toISOString(),
      },
      { merge: true }
    ).catch((err) => console.warn('Cloud sync deferred:', err));
  }, [
    students,
    feed,
    staffMembers,
    activities,
    fees,
    expenses,
    marketplaceAds,
    shopOrders,
    messages,
    medAuthorizations,
    absenceNotices,
    urgentBroadcast,
    cloudSynced,
  ]);

  useEffect(() => {
    if (isOnline && offlineQueue.length > 0) {
      setFeed((prev) => [...offlineQueue, ...prev]);
      triggerToast(`Synced ${offlineQueue.length} offline log(s) to Sekani Cloud!`);
      setOfflineQueue([]);
    }
  }, [isOnline, offlineQueue]);

  // =========================================================================
  // DERIVED FINANCIAL & SCHOOL METRICS
  // =========================================================================
  const normalizePhone = (raw) => {
    const digits = (raw || '').replace(/\D/g, '');
    if (digits.startsWith('265') && digits.length >= 12) {
      return digits.slice(3);
    }
    return digits.length > 9 ? digits.slice(-9) : digits;
  };

  const toWhatsAppNumber = (raw) => {
    const local = normalizePhone(raw);
    return local ? `265${local}` : '';
  };

  const buildWhatsAppPinUrl = (phone, name, roleLabel, pin) => {
    const waNum = toWhatsAppNumber(phone);
    const text = `Welcome to Sekani Kindergarten Portal, ${name}! Your private ${roleLabel} login PIN is *${pin}*. Please keep it private and do not share it with anyone.`;
    return waNum
      ? `https://wa.me/${waNum}?text=${encodeURIComponent(text)}`
      : `https://wa.me/?text=${encodeURIComponent(text)}`;
  };

  const familyChildren = loggedInGuardianPhone
    ? students.filter(
        (s) => normalizePhone(s.guardianPhone) === normalizePhone(loggedInGuardianPhone)
      )
    : [students[0]];

  const visibleFamilyChildren = familyChildren.length > 0 ? familyChildren : [students[0]];
  const activeChild =
    visibleFamilyChildren.find((c) => c.id === selectedChildId) || visibleFamilyChildren[0];
  const activeHouse =
    CLASSROOMS.find((c) => c.id === activeChild.classId) || CLASSROOMS[0];
  const activeGuardianName = activeChild.guardianName || 'Parent / Guardian';

  const getPickupsForChild = (child) => {
    if (child?.pickups && child.pickups.length > 0) return child.pickups;
    return [
      {
        id: `pk-${child.id}`,
        name: child.guardianName || 'Registered Parent',
        relation: 'Primary Guardian',
        idNumber: 'Verified at Office',
      },
    ];
  };

  const activeChildPickups = getPickupsForChild(activeChild);
  const activeChildFeed = feed.filter((item) => item.studentId === activeChild.id);
  const activeChildMessages = messages.filter(
    (m) => !m.studentId || m.studentId === activeChild.id
  );
  const activeChildMeds = medAuthorizations.filter(
    (m) => !m.studentId || m.studentId === activeChild.id
  );
  const activeChildAbsence = absenceNotices.find((a) => a.studentId === activeChild.id);

  const selectedHouseStudents = students.filter((s) => s.classId === selectedClassId);
  const selectedHouseStudentIds = new Set(selectedHouseStudents.map((s) => s.id));
  const houseAbsenceNotices = absenceNotices.filter((a) =>
    selectedHouseStudentIds.has(a.studentId)
  );
  const houseMedAuthorizations = medAuthorizations.filter(
    (m) => !m.studentId || selectedHouseStudentIds.has(m.studentId)
  );

  const totalPresentCount = students.filter((s) => s.status === 'in').length;
  const totalFeeIncomeMWK = fees
    .filter((f) => f.status === 'Paid')
    .reduce((sum, f) => sum + Number(f.amountMWK || 0), 0);
  const totalShopIncomeMWK = shopOrders.reduce(
    (sum, o) => sum + Number(o.totalMWK || 0),
    0
  );
  const totalIncomeMWK = totalFeeIncomeMWK + totalShopIncomeMWK;
  const collectedFeesMWK = 14250000 + totalIncomeMWK;
  const totalPendingIncomeMWK = fees
    .filter((f) => f.status !== 'Paid')
    .reduce((sum, f) => sum + Number(f.amountMWK || 0), 0);
  const totalApprovedExpensesMWK = expenses
    .filter((e) => e.status === 'Approved & Paid')
    .reduce((sum, e) => sum + Number(e.amountMWK || 0), 0);
  const netCashFlowMWK = totalIncomeMWK - totalApprovedExpensesMWK;
  const pendingApprovalExpenses = expenses.filter(
    (e) => e.status === 'Pending Director Approval'
  );
  const pendingVerificationFees = fees.filter(
    (f) => f.status === 'Pending Verification'
  );

  const channelBalances = PAYMENT_CHANNELS.reduce((acc, ch) => {
    const keyword = ch.split(' ')[0].toLowerCase();
    const sum = fees
      .filter(
        (f) => f.status === 'Paid' && (f.method || '').toLowerCase().includes(keyword)
      )
      .reduce((s, f) => s + Number(f.amountMWK || 0), 0);
    acc[ch] = sum;
    return acc;
  }, {});

  // =========================================================================
  // ROLE ACCESS & PIN VERIFICATION (WHATSAPP ONE-CLICK PER-USER PINS)
  // =========================================================================
  const DIRECTOR_LOGIN_PHONE = normalizePhone('0998417873');

  const isDirectorPhoneLogin = (rawValue) => {
    const cleaned = normalizePhone(rawValue);
    return cleaned.length >= 7 && cleaned === DIRECTOR_LOGIN_PHONE;
  };

  const handleSelectRole = (targetRole) => {
    if (targetRole === 'landing') {
      setRole('landing');
      return;
    }
    if (authenticatedRoles[targetRole]) {
      setRole(targetRole);
      return;
    }
    setAuthInput('');
    setAuthPinInput('');
    setAuthError('');
    setShowAuthInput(false);
    setAuthModalRole(targetRole);
  };

  const handleLockRole = (targetRole) => {
    setAuthenticatedRoles((prev) => ({ ...prev, [targetRole]: false }));
    if (targetRole === 'parent') {
      setLoggedInGuardianPhone('');
      try {
        sessionStorage.removeItem('sekani_guardian_phone');
      } catch {
        // Ignore storage errors
      }
    }
    setRole('landing');
    triggerToast('Portal locked');
  };

  const recordFailedAuth = (message) => {
    const nextAttempts = failedAttempts + 1;
    setFailedAttempts(nextAttempts);
    if (nextAttempts >= 5) {
      setLockoutUntil(Date.now() + 30000);
      setAuthError('Too many failed attempts. Please wait 30 seconds before trying again.');
    } else {
      setAuthError(`${message} (${5 - nextAttempts} attempt${5 - nextAttempts === 1 ? '' : 's'} left)`);
    }
  };

  const handleVerifyRoleAuth = (e) => {
    e.preventDefault();
    if (lockoutSeconds > 0) return;

    if (authModalRole === 'parent') {
      if (isDirectorPhoneLogin(authInput)) {
        const phone = authInput.trim();
        setLoggedInGuardianPhone(phone);
        try {
          sessionStorage.setItem('sekani_guardian_phone', phone);
        } catch {
          // Ignore storage errors
        }
        setFailedAttempts(0);
        setAuthenticatedRoles((prev) => ({ ...prev, parent: true }));
        setRole('parent');
        setAuthModalRole(null);
        triggerToast('Director login verified • Parent Portal unlocked');
        return;
      }
      const cleaned = normalizePhone(authInput);
      const enteredPin = authPinInput.trim();
      if (cleaned.length < 7) {
        recordFailedAuth('Please enter a valid Malawian phone number.');
        return;
      }
      const matched = students.filter(
        (s) => normalizePhone(s.guardianPhone) === cleaned
      );
      if (matched.length === 0) {
        recordFailedAuth('Phone number not recognized.');
        return;
      }
      const pinMatched = matched.find((s) => (s.loginPin || '') === enteredPin);
      if (!pinMatched) {
        recordFailedAuth('Incorrect 4-digit Parent PIN.');
        return;
      }
      const phone = authInput.trim();
      setLoggedInGuardianPhone(phone);
      try {
        sessionStorage.setItem('sekani_guardian_phone', phone);
      } catch {
        // Ignore storage errors
      }
      setFailedAttempts(0);
      setSelectedChildId(pinMatched.id);
      setAuthenticatedRoles((prev) => ({ ...prev, parent: true }));
      setRole('parent');
      setAuthModalRole(null);
      triggerToast(`Welcome, ${pinMatched.guardianName}!`);
    } else if (authModalRole === 'teacher') {
      const entered = authInput.trim();
      const matchedStaff = staffMembers.find((st) => st.loginPin === entered);
      if (matchedStaff || entered === '2025' || isDirectorPhoneLogin(entered)) {
        setFailedAttempts(0);
        setAuthenticatedRoles((prev) => ({ ...prev, teacher: true }));
        setRole('teacher');
        setAuthModalRole(null);
        triggerToast(
          matchedStaff
            ? `Welcome, ${matchedStaff.name}!`
            : isDirectorPhoneLogin(entered)
            ? 'Director login verified • Classroom Mode unlocked'
            : 'Staff PIN verified • Classroom Mode unlocked'
        );
      } else {
        recordFailedAuth('Invalid credentials.');
      }
    } else if (authModalRole === 'admin') {
      if (authInput.trim() === '8520' || isDirectorPhoneLogin(authInput)) {
        setFailedAttempts(0);
        setAuthenticatedRoles((prev) => ({ ...prev, admin: true }));
        setRole('admin');
        setAuthModalRole(null);
        triggerToast('Director login verified • Admin Portal unlocked');
      } else {
        recordFailedAuth('Invalid Director credentials.');
      }
    } else if (authModalRole === 'finance') {
      if (authInput.trim() === '3690') {
        setFailedAttempts(0);
        setAuthenticatedRoles((prev) => ({ ...prev, finance: true }));
        setRole('finance');
        setAuthModalRole(null);
        triggerToast('Finance PIN verified • Bursar Portal unlocked');
      } else {
        recordFailedAuth('Invalid Finance PIN.');
      }
    }
  };

  // =========================================================================
  // IMAGE COMPRESSION HELPER (REUSED FOR CARE LOGS, STAFF & RECEIPTS)
  // =========================================================================
  const compressImageFile = (file, maxWidth = 480, quality = 0.65) =>
    new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const scale = Math.min(1, maxWidth / img.width);
          canvas.width = img.width * scale;
          canvas.height = img.height * scale;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL('image/jpeg', quality));
        };
        img.src = event.target.result;
      };
      reader.readAsDataURL(file);
    });

  // =========================================================================
  // FINANCE & RECEIPT UPLOAD HANDLERS
  // =========================================================================
  const handleExpenseReceiptUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const compressed = await compressImageFile(file, 520, 0.7);
    setNewExpReceiptUrl(compressed);
    triggerToast('Receipt photo compressed & attached!');
  };

  const handleParentProofUpload = async (feeId, e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const compressed = await compressImageFile(file, 520, 0.7);
    setFees((prev) =>
      prev.map((f) =>
        f.id === feeId
          ? {
              ...f,
              proofUrl: compressed,
              status: 'Pending Verification',
              date: 'Uploaded Today',
            }
          : f
      )
    );
    triggerToast('Proof of payment uploaded! Sent to Finance for verification.');
  };

  const handleCreateInvoice = (e) => {
    e.preventDefault();
    const rawAmount = parseInt(newFeeAmount, 10) || 0;
    const discountPct = Math.min(100, Math.max(0, parseInt(newFeeDiscount, 10) || 0));
    if (!newFeeTitle.trim() || rawAmount <= 0) return;
    const finalAmount = Math.round(rawAmount * (1 - discountPct / 100));
    const st = students.find((s) => s.id === newFeeStudentId);
    const inv = {
      id: `inv-${Date.now()}`,
      studentId: newFeeStudentId,
      title: `${newFeeTitle.trim()}${st ? ` (${st.name})` : ''}${discountPct > 0 ? ` • ${discountPct}% Rebate` : ''}`,
      category: newFeeCategory,
      term: 'Term 2 • 2026',
      amountMWK: finalAmount,
      status: 'Pending',
      method: 'Bank Transfer / Office Cash',
      ref: `INV-${Math.floor(10000 + Math.random() * 89999)}`,
      date: 'Issued Today',
      proofUrl: '',
    };
    setFees((prev) => [inv, ...prev]);
    setNewFeeTitle('');
    setNewFeeAmount('');
    setNewFeeDiscount('0');
    triggerToast(`Invoice created: MWK ${finalAmount.toLocaleString()}`);
  };

  const handleAddExpense = (e) => {
    e.preventDefault();
    const amountVal = parseInt(newExpAmount, 10) || 0;
    if (!newExpTitle.trim() || amountVal <= 0) return;
    const needsDirectorApproval = amountVal >= 100000;
    const entry = {
      id: `exp-${Date.now()}`,
      title: newExpTitle.trim(),
      category: newExpCategory,
      amountMWK: amountVal,
      date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      method: newExpMethod,
      status: needsDirectorApproval ? 'Pending Director Approval' : 'Approved & Paid',
      loggedBy: 'Finance Officer',
      receiptUrl: newExpReceiptUrl,
    };
    setExpenses((prev) => [entry, ...prev]);
    setNewExpTitle('');
    setNewExpAmount('');
    setNewExpReceiptUrl('');
    triggerToast(
      needsDirectorApproval
        ? 'Expense logged • Queued for Director approval (≥ MWK 100,000)'
        : 'Expense logged & paid!'
    );
  };

  const handleApproveExpense = (expId) => {
    setExpenses((prev) =>
      prev.map((e) => (e.id === expId ? { ...e, status: 'Approved & Paid' } : e))
    );
    triggerToast('Expense approved by Director & marked Paid!');
  };

  const handleDeleteExpense = (expId) => {
    setExpenses((prev) => prev.filter((e) => e.id !== expId));
    triggerToast('Expense entry deleted.');
  };

  const handleVerifyPayment = (feeId) => {
    setFees((prev) =>
      prev.map((f) =>
        f.id === feeId
          ? {
              ...f,
              status: 'Paid',
              ref: f.ref.startsWith('DUE') ? `VER-${Math.floor(100000 + Math.random() * 899999)}` : f.ref,
              date: 'Verified Today',
            }
          : f
      )
    );
    triggerToast('Payment verified & receipt unlocked for parent!');
  };

  const handleExportFinanceCSV = () => {
    const rows = [
      ['Type', 'Date', 'Category', 'Description', 'Method', 'Reference', 'Status', 'Amount_MWK'],
      ...fees.map((f) => [
        'Income',
        f.date || '',
        f.category || 'Fees',
        `"${(f.title || '').replace(/"/g, '""')}"`,
        f.method || '',
        f.ref || '',
        f.status || '',
        f.amountMWK || 0,
      ]),
      ...shopOrders.map((o) => [
        'Uniform Shop',
        'Term 2',
        'Uniforms',
        `"${(o.studentName + ' - ' + o.itemsSummary).replace(/"/g, '""')}"`,
        'Mobile Money / Cash',
        o.id || '',
        o.status || '',
        o.totalMWK || 0,
      ]),
      ...expenses.map((e) => [
        'Expense',
        e.date || '',
        e.category || '',
        `"${(e.title || '').replace(/"/g, '""')}"`,
        e.method || '',
        e.id || '',
        e.status || '',
        -(e.amountMWK || 0),
      ]),
    ];
    const csvContent = rows.map((r) => r.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `sekani-finance-report-${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    triggerToast('Financial CSV Report downloaded!');
  };

  // =========================================================================
  // TEACHER CARE LOGGING & ATTENDANCE
  // =========================================================================
  const handleTeacherPhotoSelect = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const compressed = await compressImageFile(file);
    setTeacherPhotoPreview(compressed);
    triggerToast('Photo compressed (~55 KB) for Malawi data saver');
  };

  const handleLogTeacherUpdate = (type, title, description) => {
    const targetStudent =
      students.find((s) => s.id === teacherStudentId) || students[0];
    const house =
      CLASSROOMS.find((c) => c.id === targetStudent.classId) || CLASSROOMS[0];
    const entry = {
      id: `f-${Date.now()}`,
      studentId: targetStudent.id,
      type,
      title,
      description: teacherNote.trim() || description,
      photoUrl: teacherPhotoPreview || '',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      author: house.teacher,
    };

    if (isOnline) {
      setFeed((prev) => [entry, ...prev]);
      triggerToast(`Sent to ${targetStudent.name}'s parent!`);
    } else {
      setOfflineQueue((prev) => [entry, ...prev]);
      triggerToast('Saved offline • Will sync automatically when 4G returns');
    }
    setTeacherNote('');
    setTeacherPhotoPreview('');
  };

  const handleConfirmAttendance = (student) => {
    const nextStatus = student.status === 'in' ? 'out' : 'in';
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setStudents((prev) =>
      prev.map((s) =>
        s.id === student.id
          ? {
              ...s,
              status: nextStatus,
              checkInTime: nextStatus === 'in' ? timeStr : `Signed out ${timeStr}`,
            }
          : s
      )
    );
    const logEntry = {
      id: `att-${Date.now()}`,
      studentId: student.id,
      type: 'learning',
      title: nextStatus === 'in' ? 'Safe Gate Check-In' : 'Verified Gate Sign-Out',
      description:
        nextStatus === 'in'
          ? `Checked in at Area 3/028 gate with ${selectedCollector}.`
          : `Safely released to verified guardian: ${selectedCollector}.`,
      time: timeStr,
      author: 'Sekani Gate Security',
    };
    setFeed((prev) => [logEntry, ...prev]);
    setCheckInModalStudent(null);
    triggerToast(
      nextStatus === 'in'
        ? `${student.name} checked in!`
        : `${student.name} signed out to ${selectedCollector}`
    );
  };

  // =========================================================================
  // MESSAGING, HEALTH, ABSENCE, ACTIVITIES, FEES & SHOP HANDLERS
  // =========================================================================
  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;
    const msg = {
      id: `m-${Date.now()}`,
      studentId: activeChild.id,
      sender: `${activeGuardianName} (${activeChild.name})`,
      isTeacher: false,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text: newMessage.trim(),
    };
    setMessages((prev) => [...prev, msg]);
    setNewMessage('');
    triggerToast(`Message sent to ${activeHouse.teacher}`);
  };

  const handleTeacherSendReply = (e) => {
    e.preventDefault();
    if (!teacherReplyText.trim()) return;
    const currentHouseTeacher =
      CLASSROOMS.find((c) => c.id === selectedClassId)?.teacher || 'House Educator';
    const targetStudent =
      students.find((s) => s.id === teacherReplyStudentId) ||
      selectedHouseStudents[0] ||
      activeChild;
    const reply = {
      id: `m-${Date.now()}`,
      studentId: targetStudent.id,
      sender: `${currentHouseTeacher} (Teacher)`,
      isTeacher: true,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text: teacherReplyText.trim(),
    };
    setMessages((prev) => [...prev, reply]);
    setTeacherReplyText('');
    triggerToast(`Reply delivered to ${targetStudent.guardianName}`);
  };

  const handleAddMedAuthorization = (e) => {
    e.preventDefault();
    if (!newMedName.trim() || !newMedDosage.trim()) return;
    const item = {
      id: `med-${Date.now()}`,
      studentId: activeChild.id,
      medName: newMedName.trim(),
      dosage: newMedDosage.trim(),
      authorizedBy: activeGuardianName,
      status: 'Active • Signed',
      administeredLog: 'Awaiting scheduled time',
    };
    setMedAuthorizations((prev) => [item, ...prev]);
    setNewMedName('');
    setNewMedDosage('');
    setShowHealthModal(false);
    triggerToast('Signed medication authorization sent to House Teacher!');
  };

  const handleAdministerMed = (medId) => {
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setMedAuthorizations((prev) =>
      prev.map((m) =>
        m.id === medId
          ? { ...m, administeredLog: `Given at ${timeStr} by House Teacher` }
          : m
      )
    );
    triggerToast('Medication administration logged with timestamp!');
  };

  const handleSubmitAbsence = (e) => {
    e.preventDefault();
    const record = {
      id: `abs-${Date.now()}`,
      studentId: activeChild.id,
      studentName: activeChild.name,
      houseName: activeHouse.name,
      reason: absenceReason,
      note: absenceNote.trim() || 'Will return tomorrow morning.',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setAbsenceNotices((prev) => [
      record,
      ...prev.filter((item) => item.studentId !== activeChild.id),
    ]);
    setShowAbsenceModal(false);
    setAbsenceNote('');
    triggerToast(`Absence/Late notice sent to ${activeHouse.teacher}!`);
  };

  const pendingActivitiesCount = activities.filter(
    (a) => !(a.approvedBy || []).includes(activeChild.id)
  ).length;

  const handleConfirmActivityAction = (act) => {
    setActivities((prev) =>
      prev.map((item) =>
        item.id === act.id
          ? {
              ...item,
              approvedBy: [...new Set([...(item.approvedBy || []), activeChild.id])],
            }
          : item
      )
    );
    if (act.requiresPayment && act.feeMWK > 0) {
      setFees((prev) => [
        {
          id: `inv-${Date.now()}`,
          studentId: activeChild.id,
          title: `${act.title} (${activeChild.name})`,
          category: 'Excursion / Levy',
          term: 'Co-Curricular Trip',
          amountMWK: act.feeMWK,
          status: 'Paid',
          method: 'Bank Transfer',
          ref: `EXC${Math.floor(10000000 + Math.random() * 90000000)}`,
          date: 'Today',
          proofUrl: '',
        },
        ...prev,
      ]);
    }
    setSelectedActivityModal(null);
    triggerToast(`Digital slip signed for ${activeChild.name}!`);
  };

  const handlePayFee = (feeId) => {
    setFees((prev) =>
      prev.map((f) =>
        f.id === feeId
          ? {
              ...f,
              status: 'Pending Verification',
              method: 'Bank Transfer / Office Payment',
              ref: f.ref.startsWith('DUE')
                ? `PAY-${Math.floor(100000 + Math.random() * 899999)}`
                : f.ref,
              date: 'Submitted Today',
            }
          : f
      )
    );
    triggerToast('Payment logged! Sent to Finance Portal for verification.');
  };

  const handleAddToCart = (item) => {
    const size = selectedSizes[item.id] || item.sizes[0];
    const key = `${item.id}_${size}`;
    setCart((prev) => ({
      ...prev,
      [key]: {
        item,
        size,
        qty: (prev[key]?.qty || 0) + 1,
      },
    }));
    triggerToast(`Added ${item.name} (${size}) to bag`);
  };

  const handleUpdateCartQty = (key, delta) => {
    setCart((prev) => {
      const current = prev[key];
      if (!current) return prev;
      const nextQty = current.qty + delta;
      if (nextQty <= 0) {
        const copy = { ...prev };
        delete copy[key];
        return copy;
      }
      return { ...prev, [key]: { ...current, qty: nextQty } };
    });
  };

  const cartEntries = Object.entries(cart).map(([key, val]) => ({ key, ...val }));
  const cartTotal = cartEntries.reduce(
    (sum, entry) => sum + entry.item.priceMWK * entry.qty,
    0
  );

  const handlePlaceShopOrder = () => {
    if (cartEntries.length === 0) return;
    const summary = cartEntries
      .map((e) => `${e.qty}x ${e.item.name} (${e.size})`)
      .join(', ');
    const order = {
      id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      studentName: activeChild.name,
      houseName: activeHouse.name,
      itemsSummary: summary,
      totalMWK: cartTotal,
      status: 'Paid • Preparing at Office',
    };
    setShopOrders((prev) => [order, ...prev]);
    setCart({});
    triggerToast('Uniform order placed! Synced to Finance & Office.');
  };

  // =========================================================================
  // PARENT MARKETPLACE HANDLERS (Airtel Money & TNM Mpamba for Ads Only)
  // =========================================================================
  const handleAdPhotoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const compressed = await compressImageFile(file, 480, 0.7);
    setAdPhotoUrl(compressed);
    triggerToast('Business photo compressed & attached!');
  };

  const handleSubmitMarketplaceAd = (e) => {
    e.preventDefault();
    if (!adBizName.trim() || !adPhone.trim() || !adDesc.trim()) return;
    const baseMWK = adPlan === 'Featured' ? 30000 : 15000;
    const extraCount = Math.max(0, parseInt(adExtraItems, 10) || 0);
    const totalMWK = baseMWK + extraCount * 5000;
    const newAd = {
      id: `ad-${Date.now()}`,
      businessName: adBizName.trim(),
      ownerName: `${activeGuardianName} (${activeHouse.name} Parent)`,
      category: adCategory,
      plan: adPlan,
      baseMWK,
      extraItems: extraCount,
      totalMWK,
      phone: adPhone.trim(),
      description: adDesc.trim(),
      paymentMethod: adPayMethod,
      paymentRef: adPayRef.trim() || `AD-${Math.floor(10000 + Math.random() * 89999)}`,
      status: 'Pending Approval',
      photoUrl: adPhotoUrl,
    };
    setMarketplaceAds((prev) => [newAd, ...prev]);

    setFees((prev) => [
      {
        id: `inv-ad-${Date.now()}`,
        studentId: activeChild.id,
        title: `Marketplace Ad: ${newAd.businessName} (${newAd.plan}${extraCount > 0 ? ` +${extraCount} items` : ''})`,
        category: 'Marketplace Ad',
        term: 'Monthly Subscription',
        amountMWK: totalMWK,
        status: adPayRef.trim() ? 'Pending Verification' : 'Pending',
        method: `${adPayMethod} (Ads Only)`,
        ref: newAd.paymentRef,
        date: 'Submitted Today',
        proofUrl: '',
      },
      ...prev,
    ]);

    setAdBizName('');
    setAdPhone('');
    setAdDesc('');
    setAdExtraItems(0);
    setAdPayRef('');
    setAdPhotoUrl('');
    setShowAdModal(false);
    triggerToast('Ad submitted! Sent to Director for approval & Finance for verification.');
  };

  const handleUpdateAdStatus = (adId, nextStatus) => {
    setMarketplaceAds((prev) =>
      prev.map((ad) => (ad.id === adId ? { ...ad, status: nextStatus } : ad))
    );
    triggerToast(`Marketplace ad marked ${nextStatus}!`);
  };

  const handleDeleteMarketplaceAd = (adId) => {
    setMarketplaceAds((prev) => prev.filter((ad) => ad.id !== adId));
    triggerToast('Marketplace listing deleted.');
  };

  // =========================================================================
  // DIRECTOR ADMIN HANDLERS (WITH PIN GENERATION & RESET)
  // =========================================================================
  const handleEnrollStudent = (e) => {
    e.preventDefault();
    if (!newStudentName.trim() || !newGuardianName.trim() || !newGuardianPhone.trim()) return;
    const initials = newStudentName
      .trim()
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
    const loginPin = generateFourDigitPin();
    const created = {
      id: `s-${Date.now()}`,
      name: newStudentName.trim(),
      classId: newStudentClass,
      guardianName: newGuardianName.trim(),
      guardianPhone: newGuardianPhone.trim(),
      loginPin,
      allergy: newStudentAllergy.trim() || 'None',
      status: 'in',
      checkInTime: 'Enrolled Today',
      qrCode: `SEK-2026-${initials}${Math.floor(10 + Math.random() * 89)}`,
      pickups: [
        {
          id: `pk-${Date.now()}`,
          name: newGuardianName.trim(),
          relation: 'Primary Guardian',
          idNumber: 'Verified at Office',
        },
      ],
    };
    setStudents((prev) => [...prev, created]);
    setNewStudentName('');
    setNewGuardianName('');
    setNewGuardianPhone('');
    setNewStudentAllergy('None');
    triggerToast(`${created.name} enrolled! Parent PIN: ${loginPin} — tap WhatsApp to send.`);
  };

  const handleResetStudentPin = (studentId) => {
    const newPin = generateFourDigitPin();
    const target = students.find((s) => s.id === studentId);
    setStudents((prev) =>
      prev.map((s) => (s.id === studentId ? { ...s, loginPin: newPin } : s))
    );
    triggerToast(`New PIN ${newPin} generated for ${target?.guardianName || 'parent'}`);
  };

  const handleResetStaffPin = (staffId) => {
    const newPin = generateFourDigitPin();
    const target = staffMembers.find((st) => st.id === staffId);
    setStaffMembers((prev) =>
      prev.map((st) => (st.id === staffId ? { ...st, loginPin: newPin } : st))
    );
    triggerToast(`New PIN ${newPin} generated for ${target?.name || 'educator'}`);
  };

  const handleStaffPhotoUpload = async (staffId, e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const compressed = await compressImageFile(file, 320, 0.72);
    setStaffMembers((prev) =>
      prev.map((st) => (st.id === staffId ? { ...st, photoUrl: compressed } : st))
    );
    triggerToast('Educator portrait saved to Sekani Cloud!');
  };

  const handleAddStaffMember = (e) => {
    e.preventDefault();
    if (!newStaffName.trim() || !newStaffRole.trim()) return;
    const loginPin = generateFourDigitPin();
    setStaffMembers((prev) => [
      ...prev,
      {
        id: `st-${Date.now()}`,
        name: newStaffName.trim(),
        role: newStaffRole.trim(),
        phone: newStaffPhone.trim(),
        loginPin,
        qualification: newStaffQual.trim() || 'Early Childhood Educator',
        bio: newStaffBio.trim() || 'Dedicated to nurturing excellence at Sekani Kindergarten.',
        photoUrl: '',
      },
    ]);
    setNewStaffName('');
    setNewStaffRole('');
    setNewStaffPhone('');
    setNewStaffQual('');
    setNewStaffBio('');
    triggerToast(`Staff added! PIN: ${loginPin} — tap WhatsApp to send.`);
  };

  const handleDeleteStudent = (studentId) => {
    const target = students.find((s) => s.id === studentId);
    if (!target) return;
    const remaining = students.filter((s) => s.id !== studentId);
    setStudents(remaining);
    setFeed((prev) => prev.filter((f) => f.studentId !== studentId));
    setMessages((prev) => prev.filter((m) => m.studentId !== studentId));
    setMedAuthorizations((prev) => prev.filter((m) => m.studentId !== studentId));
    setAbsenceNotices((prev) => prev.filter((a) => a.studentId !== studentId));
    if (selectedChildId === studentId && remaining.length > 0) {
      setSelectedChildId(remaining[0].id);
    }
    if (teacherStudentId === studentId && remaining.length > 0) {
      setTeacherStudentId(remaining[0].id);
    }
    triggerToast(`${target.name} removed from enrolled directory.`);
  };

  const handleDeleteStaffMember = (staffId) => {
    const target = staffMembers.find((st) => st.id === staffId);
    if (!target) return;
    setStaffMembers((prev) => prev.filter((st) => st.id !== staffId));
    triggerToast(`${target.name} removed from Team directory.`);
  };

  const handleSendUrgentBroadcast = (e) => {
    e.preventDefault();
    if (!broadcastInput.trim()) return;
    setUrgentBroadcast({
      text: broadcastInput.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    });
    setBroadcastInput('');
    triggerToast('Urgent broadcast sent to all Parent & Teacher screens!');
  };

  const handleDirectorAddActivity = (e) => {
    e.preventDefault();
    if (!newEventTitle.trim()) return;
    const feeVal = parseInt(newEventFee, 10) || 0;
    setActivities((prev) => [
      {
        id: `act-${Date.now()}`,
        title: newEventTitle.trim(),
        category: 'School Notice',
        date: 'Upcoming Term 2',
        location: 'Sekani Kindergarten, Area 3/028',
        description: 'Published by Sekani Administration. Please sign digital permission slip.',
        feeMWK: feeVal,
        requiresPayment: feeVal > 0,
        approvedBy: [],
      },
      ...prev,
    ]);
    setNewEventTitle('');
    setNewEventFee('0');
    triggerToast('Event & permission slip published to parents!');
  };

  const handleMarkOrderReady = (orderId) => {
    setShopOrders((prev) =>
      prev.map((o) =>
        o.id === orderId ? { ...o, status: 'Ready for Gate Pickup' } : o
      )
    );
    triggerToast('Order marked Ready for Gate Pickup!');
  };

  // =========================================================================
  // RENDER MOBILE PORTAL SHELL
  // =========================================================================
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F4EEFF] via-[#FAF8FF] to-[#EEF2FF] flex flex-col items-center justify-center p-2 sm:p-4 font-sans text-stone-900">
      <div className="w-full max-w-[430px] mb-2.5 flex items-center justify-between gap-1 bg-white/90 backdrop-blur-md px-2 py-1.5 rounded-2xl border border-purple-200 shadow-xs">
        <div className="flex items-center gap-0.5 overflow-x-auto">
          {[
            { id: 'landing', label: 'Home' },
            { id: 'parent', label: 'Parent' },
            { id: 'teacher', label: 'Teacher' },
            { id: 'finance', label: 'Finance' },
            { id: 'admin', label: 'Director' },
          ].map((r) => (
            <button
              key={r.id}
              onClick={() => handleSelectRole(r.id)}
              className={`px-2 py-1 rounded-xl text-[10px] font-bold transition shrink-0 ${
                role === r.id
                  ? 'bg-[#5C00DF] text-white shadow-2xs'
                  : 'text-stone-600 hover:bg-purple-50'
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>

        <button
          onClick={() => setIsOnline((prev) => !prev)}
          className={`flex items-center gap-1 px-2 py-1 rounded-xl text-[10px] font-bold border transition shrink-0 ${
            isOnline
              ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
              : 'bg-amber-50 text-amber-800 border-amber-300'
          }`}
          title="Toggle 4G/Offline sync test"
        >
          {isOnline ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
          <span>{cloudSynced && isOnline ? 'Live' : isOnline ? '4G' : 'Off'}</span>
        </button>
      </div>

      <div className="w-full max-w-[430px] h-[790px] max-h-[90vh] bg-[#FAF8FF] rounded-[2.25rem] shadow-2xl border-[6px] border-stone-900 overflow-hidden flex flex-col relative">
        {toastMsg && (
          <div className="absolute top-3 left-3 right-3 z-50 bg-stone-900 text-white text-xs font-semibold px-3.5 py-2.5 rounded-2xl shadow-lg flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{toastMsg}</span>
          </div>
        )}

        {urgentBroadcast && (
          <div className="bg-[#C40911] text-white px-3.5 py-2 text-xs flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2">
              <Megaphone className="w-4 h-4 shrink-0 animate-pulse" />
              <div>
                <span className="font-extrabold uppercase text-[10px] tracking-wider block">
                  Urgent Sekani Alert ({urgentBroadcast.time})
                </span>
                <p className="text-[11px] leading-snug">{urgentBroadcast.text}</p>
              </div>
            </div>
            <button
              onClick={() => setUrgentBroadcast(null)}
              className="p-1 rounded-lg bg-white/20 hover:bg-white/30"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        <div className="flex-1 flex flex-col overflow-hidden">
          {role === 'landing' && (
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              <div className="bg-white rounded-3xl p-4 border border-[#EDE9FE] shadow-xs text-center space-y-2">
                <SekaniLogo />
                <div className="inline-flex items-center gap-1.5 bg-purple-50 text-[#5C00DF] px-3 py-1 rounded-full text-[11px] font-extrabold">
                  <Sparkles className="w-3.5 h-3.5 text-[#C40911]" />
                  <span>‘Expect Excellence’ • Est. 2025 • Lilongwe</span>
                </div>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Area 3/028 along Glyn Jones Rd., Lilongwe. Nurturing early learners (9 months – 5 years) through our blended <strong>Cambridge & Montessori</strong> curriculum.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-2.5">
                <button
                  onClick={() => handleSelectRole('parent')}
                  className="w-full bg-[#5C00DF] hover:bg-[#4B00B8] text-white p-3.5 rounded-2xl flex items-center justify-between shadow-sm transition"
                >
                  <div className="flex items-center gap-3 text-left">
                    <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center">
                      <Heart className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-extrabold">Parent & Guardian Portal</p>
                      <p className="text-[11px] text-purple-200">
                        Live care feed, Gate QR, MWK fees & proof upload
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5" />
                </button>

                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => handleSelectRole('teacher')}
                    className="bg-white hover:bg-purple-50 border border-purple-200 p-2.5 rounded-2xl text-left transition shadow-2xs"
                  >
                    <div className="w-7 h-7 rounded-xl bg-blue-50 text-[#1524E1] flex items-center justify-center mb-1.5">
                      <UserCheck className="w-4 h-4" />
                    </div>
                    <p className="text-[11px] font-extrabold text-stone-900">Teacher</p>
                    <p className="text-[9px] text-stone-500">Class logs</p>
                  </button>

                  <button
                    onClick={() => handleSelectRole('finance')}
                    className="bg-white hover:bg-emerald-50 border border-emerald-200 p-2.5 rounded-2xl text-left transition shadow-2xs"
                  >
                    <div className="w-7 h-7 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-1.5">
                      <Wallet className="w-4 h-4" />
                    </div>
                    <p className="text-[11px] font-extrabold text-stone-900">Finance</p>
                    <p className="text-[9px] text-stone-500">MWK & reports</p>
                  </button>

                  <button
                    onClick={() => handleSelectRole('admin')}
                    className="bg-white hover:bg-red-50 border border-red-200 p-2.5 rounded-2xl text-left transition shadow-2xs"
                  >
                    <div className="w-7 h-7 rounded-xl bg-red-50 text-[#C40911] flex items-center justify-center mb-1.5">
                      <Shield className="w-4 h-4" />
                    </div>
                    <p className="text-[11px] font-extrabold text-stone-900">Director</p>
                    <p className="text-[9px] text-stone-500">Admin & staff</p>
                  </button>
                </div>
              </div>

              <div className="bg-white rounded-3xl p-4 border border-[#EDE9FE] space-y-2.5 shadow-2xs">
                <div className="flex items-center justify-between">
                  <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#5C00DF]">
                    Our 4 Flower Houses
                  </h2>
                  <span className="text-[10px] font-bold text-stone-500">9m – 5 yrs</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {CLASSROOMS.map((house) => (
                    <div
                      key={house.id}
                      className="p-2.5 rounded-2xl bg-[#FAF8FF] border border-purple-100 space-y-0.5"
                    >
                      <p className="text-xs font-extrabold" style={{ color: house.accent }}>
                        {house.name}
                      </p>
                      <p className="text-[10px] font-semibold text-stone-700">{house.level}</p>
                      <p className="text-[10px] text-stone-500">Lead: {house.teacher}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-purple-50 border border-purple-200 rounded-3xl p-3.5 space-y-1.5">
                <p className="text-xs font-extrabold text-[#5C00DF] flex items-center gap-1.5">
                  <Utensils className="w-4 h-4 text-[#C40911]" />
                  <span>What to Pack in Your Child’s Bag</span>
                </p>
                <ul className="text-[11px] text-stone-700 space-y-1">
                  <li>• <strong>Home-Packed Meals:</strong> Morning snack, lunchbox & water bottle (learners bring their own food).</li>
                  <li>• <strong>Changing & Potty:</strong> Nappy, spare set of clothes & potty (for potty training).</li>
                  <li>• <strong>Naptime:</strong> Beds & warm fleece blankets are provided by Sekani.</li>
                </ul>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  onClick={() => setShowAdmissionsModal(true)}
                  className="bg-[#C40911] hover:bg-red-700 text-white py-3 px-3 rounded-2xl text-xs font-bold shadow-xs transition"
                >
                  Book Visit / Apply
                </button>
                <button
                  onClick={() => setShowSchoolInfoDrawer(true)}
                  className="bg-white hover:bg-purple-50 text-[#5C00DF] border border-purple-200 py-3 px-3 rounded-2xl text-xs font-bold transition"
                >
                  Curriculum, Staff & Info
                </button>
              </div>

              <div className="bg-white rounded-2xl p-3 border border-[#EDE9FE] text-[11px] text-stone-600 space-y-1">
                <p className="font-bold text-stone-900 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#C40911]" />
                  <span>Area 3/028, Glyn Jones Rd., P.O. Box 1932, Lilongwe</span>
                </p>
                <p className="flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-[#1524E1]" />
                  <span>0999 099 910 / 0885 656 757</span>
                </p>
                <p className="flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-[#5C00DF]" />
                  <span>kindergarteninforsekani@gmail.com</span>
                </p>
              </div>
            </div>
          )}

          {role === 'parent' && (
            <div className="flex-1 flex flex-col overflow-hidden">
              <div className="bg-[#5C00DF] text-white px-4 pt-3.5 pb-3 shrink-0">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <SekaniLogo compact />
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-purple-200 font-bold block">
                        Sekani Family Portal
                      </span>
                      <h1 className="text-sm font-extrabold leading-tight">{activeChild.name}</h1>
                      <p className="text-[11px] text-purple-200">
                        {activeHouse.name} • {activeHouse.teacher}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => setShowQrModal(true)}
                      className="bg-white text-[#5C00DF] px-2.5 py-2 rounded-xl text-[11px] font-extrabold flex items-center gap-1 shadow-xs"
                    >
                      <QrCode className="w-4 h-4" />
                      <span>Gate QR</span>
                    </button>
                    <button
                      onClick={() => handleLockRole('parent')}
                      className="bg-white/15 hover:bg-white/25 text-white p-2 rounded-xl"
                      title="Sign out"
                    >
                      <Lock className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {visibleFamilyChildren.length > 1 && (
                  <div className="flex items-center gap-1.5 mt-2.5 pt-2 border-t border-white/15 overflow-x-auto">
                    {visibleFamilyChildren.map((child) => (
                      <button
                        key={child.id}
                        onClick={() => setSelectedChildId(child.id)}
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold transition ${
                          child.id === activeChild.id
                            ? 'bg-white text-[#5C00DF]'
                            : 'bg-white/15 text-white'
                        }`}
                      >
                        {child.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex-1 overflow-y-auto p-3.5 space-y-3">
                {parentTab === 'today' && (
                  <>
                    <div className="bg-white rounded-2xl p-3 border border-[#EDE9FE] flex items-center justify-between shadow-2xs">
                      <div className="flex items-center gap-2.5">
                        <div
                          className={`w-2.5 h-2.5 rounded-full ${
                            activeChild.status === 'in' ? 'bg-emerald-500' : 'bg-amber-500'
                          }`}
                        />
                        <div>
                          <p className="text-xs font-extrabold text-stone-900">
                            {activeChild.status === 'in'
                              ? 'Checked In at Area 3/028'
                              : 'Currently Signed Out'}
                          </p>
                          <p className="text-[11px] text-stone-500">{activeChild.checkInTime}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => setShowSchoolInfoDrawer(true)}
                        className="text-[11px] font-bold text-[#5C00DF] bg-purple-50 px-2.5 py-1.5 rounded-xl"
                      >
                        School Info
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => setShowHealthModal(true)}
                        className="bg-white hover:bg-purple-50 border border-purple-200 rounded-xl px-3 py-2 flex items-center justify-between text-left transition shadow-2xs"
                      >
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-lg bg-red-50 text-[#C40911] flex items-center justify-center shrink-0">
                            <Pill className="w-3.5 h-3.5" />
                          </div>
                          <div>
                            <p className="text-[11px] font-bold text-stone-900">Health & Meds</p>
                            <p className="text-[9px] text-stone-500">
                              {activeChildMeds.length} active chart
                            </p>
                          </div>
                        </div>
                        <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
                      </button>

                      <button
                        onClick={() => setShowAbsenceModal(true)}
                        className="bg-white hover:bg-blue-50 border border-blue-200 rounded-xl px-3 py-2 flex items-center justify-between text-left transition shadow-2xs"
                      >
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-lg bg-blue-50 text-[#1524E1] flex items-center justify-center shrink-0">
                            <CalendarOff className="w-3.5 h-3.5" />
                          </div>
                          <div>
                            <p className="text-[11px] font-bold text-stone-900">Absence / Late</p>
                            <p className="text-[9px] text-stone-500">
                              {activeChildAbsence ? 'Notice sent' : 'Notify teacher'}
                            </p>
                          </div>
                        </div>
                        <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
                      </button>
                    </div>

                    {activeChildAbsence && (
                      <div className="bg-blue-50 border border-blue-200 rounded-xl px-3 py-2 text-[11px] text-blue-950 flex items-center justify-between">
                        <span>
                          <strong>Notice Sent ({activeChildAbsence.time}):</strong>{' '}
                          {activeChildAbsence.reason} — {activeChildAbsence.note}
                        </span>
                        <button
                          onClick={() =>
                            setAbsenceNotices((prev) =>
                              prev.filter((a) => a.studentId !== activeChild.id)
                            )
                          }
                          className="text-[10px] font-bold text-[#1524E1] underline ml-2 shrink-0"
                        >
                          Clear
                        </button>
                      </div>
                    )}

                    <div className="grid grid-cols-3 gap-1 bg-purple-100/70 p-1 rounded-2xl">
                      {[
                        { id: 'feed', label: 'Live Feed' },
                        { id: 'schedule', label: 'Routine' },
                        { id: 'progress', label: 'Progress' },
                      ].map((sv) => (
                        <button
                          key={sv.id}
                          onClick={() => setTodaySubView(sv.id)}
                          className={`py-1.5 rounded-xl text-[11px] font-bold transition ${
                            todaySubView === sv.id
                              ? 'bg-white text-[#5C00DF] shadow-2xs'
                              : 'text-stone-600'
                          }`}
                        >
                          {sv.label}
                        </button>
                      ))}
                    </div>

                    {todaySubView === 'feed' && (
                      <div className="space-y-2.5">
                        {activeChildFeed.length === 0 ? (
                          <div className="bg-white rounded-2xl p-5 border border-[#EDE9FE] text-center text-xs text-stone-500">
                            No care logs posted yet for {activeChild.name} today.
                          </div>
                        ) : (
                          activeChildFeed.map((item) => (
                            <div
                              key={item.id}
                              className="bg-white rounded-2xl p-3.5 border border-[#EDE9FE] space-y-2 shadow-2xs"
                            >
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                  <span className="w-7 h-7 rounded-xl bg-purple-50 text-[#5C00DF] flex items-center justify-center">
                                    {item.type === 'meal' ? (
                                      <Utensils className="w-3.5 h-3.5" />
                                    ) : item.type === 'nap' ? (
                                      <Clock className="w-3.5 h-3.5" />
                                    ) : (
                                      <Sparkles className="w-3.5 h-3.5" />
                                    )}
                                  </span>
                                  <div>
                                    <p className="text-xs font-extrabold text-stone-900">
                                      {item.title}
                                    </p>
                                    <p className="text-[10px] text-stone-400">
                                      {item.author} • {item.time}
                                    </p>
                                  </div>
                                </div>
                              </div>
                              <p className="text-xs text-stone-600 leading-relaxed">
                                {item.description}
                              </p>
                              {item.photoUrl && (
                                <img
                                  src={item.photoUrl}
                                  alt={item.title}
                                  className="w-full h-40 object-cover rounded-xl border border-purple-100"
                                />
                              )}
                            </div>
                          ))
                        )}
                      </div>
                    )}

                    {todaySubView === 'schedule' && (
                      <div className="bg-white rounded-2xl p-3.5 border border-[#EDE9FE] space-y-2.5">
                        <h3 className="text-xs font-extrabold text-[#5C00DF]">
                          {activeHouse.name} Daily Routine
                        </h3>
                        {DAILY_SCHEDULE.map((slot, idx) => (
                          <div
                            key={idx}
                            className="border-l-2 border-[#5C00DF] pl-2.5 py-0.5 space-y-0.5"
                          >
                            <p className="text-[10px] font-extrabold text-[#1524E1]">{slot.time}</p>
                            <p className="text-xs font-bold text-stone-900">{slot.title}</p>
                            <p className="text-[11px] text-stone-500">{slot.note}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    {todaySubView === 'progress' && (
                      <div className="bg-white rounded-2xl p-3.5 border border-[#EDE9FE] space-y-2.5">
                        <div className="flex items-center justify-between">
                          <h3 className="text-xs font-extrabold text-[#5C00DF]">
                            Cambridge & Montessori Milestones
                          </h3>
                          <span className="text-[10px] font-bold bg-purple-50 text-[#5C00DF] px-2 py-0.5 rounded-full">
                            Term 2
                          </span>
                        </div>
                        {CAMBRIDGE_PROGRESS.map((skill, idx) => (
                          <div
                            key={idx}
                            className="p-2.5 rounded-xl bg-[#FAF8FF] border border-purple-100 space-y-1"
                          >
                            <div className="flex items-center justify-between">
                              <p className="text-xs font-bold text-stone-900">{skill.area}</p>
                              <span
                                className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                  skill.level === 'Confident'
                                    ? 'bg-emerald-100 text-emerald-800'
                                    : 'bg-blue-100 text-[#1524E1]'
                                }`}
                              >
                                {skill.level}
                              </span>
                            </div>
                            <p className="text-[11px] text-stone-600">{skill.note}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </>
                )}

                {parentTab === 'activities' && (
                  <div className="space-y-3">
                    <div className="bg-white rounded-2xl p-3.5 border border-[#EDE9FE]">
                      <h2 className="text-sm font-extrabold text-stone-900">
                        Events & Digital Permission Slips
                      </h2>
                      <p className="text-[11px] text-stone-500">
                        Sign off excursions & co-curricular activities for {activeChild.name}.
                      </p>
                    </div>

                    {activities.map((act) => {
                      const isApproved = (act.approvedBy || []).includes(activeChild.id);
                      return (
                        <div
                          key={act.id}
                          className="bg-white rounded-2xl p-3.5 border border-[#EDE9FE] space-y-2 shadow-2xs"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-purple-100 text-[#5C00DF]">
                              {act.category}
                            </span>
                            <span className="text-[11px] font-bold text-stone-500">{act.date}</span>
                          </div>
                          <h3 className="text-xs font-extrabold text-stone-900">{act.title}</h3>
                          <p className="text-[11px] text-stone-600 leading-relaxed">
                            {act.description}
                          </p>
                          <div className="flex items-center justify-between pt-1">
                            <span className="text-xs font-extrabold text-[#1524E1]">
                              {act.feeMWK > 0
                                ? `MWK ${act.feeMWK.toLocaleString()}`
                                : 'Included in Tuition'}
                            </span>
                            {isApproved ? (
                              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-xl">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                <span>Signed & Approved</span>
                              </span>
                            ) : (
                              <button
                                onClick={() => setSelectedActivityModal(act)}
                                className="bg-[#5C00DF] hover:bg-[#4A00B8] text-white px-3 py-1.5 rounded-xl text-[11px] font-bold"
                              >
                                Review & Sign Slip
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {parentTab === 'fees' && (
                  <div className="space-y-3">
                    <div className="bg-gradient-to-r from-[#5C00DF] to-[#1524E1] text-white rounded-2xl p-4 space-y-1">
                      <p className="text-[10px] uppercase tracking-wider text-purple-200 font-bold">
                        School Fee Payments
                      </p>
                      <p className="text-xs font-extrabold">
                        Bank Transfer or Cash at Area 3/028 Office
                      </p>
                      <p className="text-[11px] text-purple-100">
                        Reference: {activeChild.name} ({activeHouse.name}) • Upload proof below
                      </p>
                    </div>

                    {fees.map((inv) => (
                      <div
                        key={inv.id}
                        className="bg-white rounded-2xl p-3.5 border border-[#EDE9FE] space-y-2 shadow-2xs"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold text-stone-400">
                            {inv.category || 'Fees'} • {inv.term}
                          </span>
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                              inv.status === 'Paid'
                                ? 'bg-emerald-100 text-emerald-800'
                                : inv.status === 'Pending Verification'
                                ? 'bg-blue-100 text-[#1524E1]'
                                : 'bg-amber-100 text-amber-800'
                            }`}
                          >
                            {inv.status}
                          </span>
                        </div>
                        <h3 className="text-xs font-extrabold text-stone-900">{inv.title}</h3>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-black text-stone-900">
                            MWK {Number(inv.amountMWK || 0).toLocaleString()}
                          </span>
                          {inv.status === 'Paid' ? (
                            <button
                              onClick={() =>
                                triggerToast(`Receipt ${inv.ref} verified (${inv.date})`)
                              }
                              className="inline-flex items-center gap-1 text-[11px] font-bold text-[#5C00DF] bg-purple-50 px-2.5 py-1.5 rounded-xl"
                            >
                              <Download className="w-3.5 h-3.5" />
                              <span>Receipt ({inv.ref})</span>
                            </button>
                          ) : (
                            <div className="flex items-center gap-1.5">
                              <label className="inline-flex items-center gap-1 bg-purple-50 hover:bg-purple-100 text-[#5C00DF] px-2.5 py-1.5 rounded-xl text-[10px] font-bold cursor-pointer">
                                <Upload className="w-3 h-3" />
                                <span>{inv.proofUrl ? 'Update Proof' : 'Upload Proof'}</span>
                                <input
                                  type="file"
                                  accept="image/*"
                                  onChange={(e) => handleParentProofUpload(inv.id, e)}
                                  className="hidden"
                                />
                              </label>
                              {inv.status === 'Pending' && (
                                <button
                                  onClick={() => handlePayFee(inv.id)}
                                  className="bg-[#C40911] hover:bg-red-700 text-white px-2.5 py-1.5 rounded-xl text-[10px] font-bold"
                                >
                                  Log Paid
                                </button>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {parentTab === 'shop' && (
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-1 bg-purple-100/80 p-1 rounded-2xl">
                      <button
                        onClick={() => setShopSubTab('uniforms')}
                        className={`py-2 rounded-xl text-xs font-extrabold transition ${
                          shopSubTab === 'uniforms'
                            ? 'bg-white text-[#5C00DF] shadow-2xs'
                            : 'text-stone-600'
                        }`}
                      >
                        School Uniforms
                      </button>
                      <button
                        onClick={() => setShopSubTab('marketplace')}
                        className={`py-2 rounded-xl text-xs font-extrabold transition ${
                          shopSubTab === 'marketplace'
                            ? 'bg-white text-[#5C00DF] shadow-2xs'
                            : 'text-stone-600'
                        }`}
                      >
                        Parent Marketplace
                      </button>
                    </div>

                    {shopSubTab === 'uniforms' ? (
                      <>
                        <div className="bg-white rounded-2xl p-3.5 border border-[#EDE9FE] flex items-center justify-between">
                          <div>
                            <h2 className="text-sm font-extrabold text-stone-900">
                              Sekani Uniform Shop
                            </h2>
                            <p className="text-[11px] text-stone-500">
                              Order corporate polos, PE kits & sun hats
                            </p>
                          </div>
                          {cartEntries.length > 0 && (
                            <button
                              onClick={handlePlaceShopOrder}
                              className="bg-[#C40911] text-white px-3 py-1.5 rounded-xl text-[11px] font-bold shadow-xs"
                            >
                              Order ({cartTotal.toLocaleString()} MWK)
                            </button>
                          )}
                        </div>

                        {cartEntries.length > 0 && (
                          <div className="bg-purple-50 rounded-2xl p-3 border border-purple-200 space-y-1.5">
                            <p className="text-[11px] font-extrabold text-[#5C00DF]">
                              Uniform Bag ({cartEntries.reduce((n, e) => n + e.qty, 0)} items)
                            </p>
                            {cartEntries.map((entry) => (
                              <div
                                key={entry.key}
                                className="flex items-center justify-between text-xs bg-white px-2.5 py-1.5 rounded-xl border border-purple-100"
                              >
                                <span className="font-semibold text-stone-800 truncate pr-2">
                                  {entry.item.name} ({entry.size})
                                </span>
                                <div className="flex items-center gap-1.5 shrink-0">
                                  <button
                                    onClick={() => handleUpdateCartQty(entry.key, -1)}
                                    className="w-5 h-5 rounded-md bg-stone-100 font-bold text-stone-700"
                                  >
                                    -
                                  </button>
                                  <span className="font-extrabold text-stone-900 w-4 text-center">
                                    {entry.qty}
                                  </span>
                                  <button
                                    onClick={() => handleUpdateCartQty(entry.key, 1)}
                                    className="w-5 h-5 rounded-md bg-purple-100 font-bold text-[#5C00DF]"
                                  >
                                    +
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}

                        <div className="grid grid-cols-1 gap-2.5">
                          {UNIFORM_ITEMS.map((item) => (
                            <div
                              key={item.id}
                              className="bg-white rounded-2xl p-3.5 border border-[#EDE9FE] space-y-2 shadow-2xs"
                            >
                              <div className="flex items-start justify-between">
                                <div>
                                  <h3 className="text-xs font-extrabold text-stone-900">
                                    {item.name}
                                  </h3>
                                  <p className="text-[11px] text-stone-500">{item.desc}</p>
                                </div>
                                <span className="text-xs font-black text-[#5C00DF]">
                                  MWK {item.priceMWK.toLocaleString()}
                                </span>
                              </div>
                              <div className="flex items-center justify-between pt-1">
                                <div className="flex items-center gap-1">
                                  {item.sizes.map((sz) => (
                                    <button
                                      key={sz}
                                      onClick={() =>
                                        setSelectedSizes((prev) => ({ ...prev, [item.id]: sz }))
                                      }
                                      className={`px-2 py-0.5 rounded-lg text-[10px] font-bold border ${
                                        (selectedSizes[item.id] || item.sizes[0]) === sz
                                          ? 'bg-purple-100 border-[#5C00DF] text-[#5C00DF]'
                                          : 'border-stone-200 text-stone-600'
                                      }`}
                                    >
                                      {sz}
                                    </button>
                                  ))}
                                </div>
                                <button
                                  onClick={() => handleAddToCart(item)}
                                  className="bg-[#5C00DF] text-white px-3 py-1.5 rounded-xl text-[11px] font-bold"
                                >
                                  + Add
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="bg-gradient-to-r from-[#5C00DF] to-[#1524E1] text-white rounded-2xl p-3.5 flex items-center justify-between gap-2 shadow-xs">
                          <div>
                            <h2 className="text-sm font-extrabold">Sekani Business Hub</h2>
                            <p className="text-[10px] text-purple-200">
                              Support trusted businesses owned by Sekani families
                            </p>
                          </div>
                          <button
                            onClick={() => {
                              setAdPhone(activeChild.guardianPhone || '');
                              setShowAdModal(true);
                            }}
                            className="bg-white text-[#5C00DF] px-2.5 py-2 rounded-xl text-[10px] font-extrabold shrink-0 shadow-xs"
                          >
                            + Advertise
                          </button>
                        </div>

                        <div className="flex gap-1.5 overflow-x-auto pb-0.5">
                          {MARKETPLACE_CATEGORIES.map((cat) => (
                            <button
                              key={cat}
                              onClick={() => setMarketCategoryFilter(cat)}
                              className={`px-2.5 py-1 rounded-xl text-[10px] font-bold shrink-0 border transition ${
                                marketCategoryFilter === cat
                                  ? 'bg-[#5C00DF] text-white border-[#5C00DF]'
                                  : 'bg-white text-stone-600 border-purple-200'
                              }`}
                            >
                              {cat}
                            </button>
                          ))}
                        </div>

                        <div className="space-y-2.5">
                          {marketplaceAds
                            .filter(
                              (ad) =>
                                ad.status === 'Active' &&
                                (marketCategoryFilter === 'All' || ad.category === marketCategoryFilter)
                            )
                            .sort((a, b) => (a.plan === 'Featured' ? -1 : b.plan === 'Featured' ? 1 : 0))
                            .map((ad) => {
                              const waDigits = (ad.phone || '').replace(/\D/g, '').slice(-9);
                              const maxItems = (ad.plan === 'Featured' ? 8 : 3) + (ad.extraItems || 0);
                              return (
                                <div
                                  key={ad.id}
                                  className={`bg-white rounded-2xl p-3.5 border space-y-2 shadow-2xs ${
                                    ad.plan === 'Featured'
                                      ? 'border-[#5C00DF] ring-1 ring-purple-200'
                                      : 'border-[#EDE9FE]'
                                  }`}
                                >
                                  <div className="flex items-start justify-between gap-2">
                                    <div>
                                      <div className="flex items-center gap-1.5 flex-wrap">
                                        {ad.plan === 'Featured' && (
                                          <span className="bg-amber-100 text-amber-900 text-[9px] font-extrabold px-2 py-0.5 rounded-full">
                                            ★ Featured Partner
                                          </span>
                                        )}
                                        <span className="bg-purple-50 text-[#5C00DF] text-[9px] font-bold px-2 py-0.5 rounded-full">
                                          {ad.category}
                                        </span>
                                      </div>
                                      <h3 className="text-xs font-extrabold text-stone-900 mt-1">
                                        {ad.businessName}
                                      </h3>
                                      <p className="text-[10px] text-stone-500">
                                        {ad.ownerName} • Up to {maxItems} items
                                      </p>
                                    </div>
                                  </div>

                                  {ad.photoUrl && (
                                    <img
                                      src={ad.photoUrl}
                                      alt={ad.businessName}
                                      className="w-full h-32 object-cover rounded-xl border border-purple-100"
                                    />
                                  )}

                                  <p className="text-[11px] text-stone-600 leading-relaxed">
                                    {ad.description}
                                  </p>

                                  <div className="grid grid-cols-2 gap-2 pt-1">
                                    <a
                                      href={`https://wa.me/265${waDigits}?text=${encodeURIComponent(
                                        `Hello ${ad.businessName}! I saw your business on the Sekani Kindergarten Parent Marketplace.`
                                      )}`}
                                      target="_blank"
                                      rel="noreferrer"
                                      className="bg-emerald-600 hover:bg-emerald-700 text-white py-2 rounded-xl text-[11px] font-bold text-center"
                                    >
                                      WhatsApp
                                    </a>
                                    <a
                                      href={`tel:${ad.phone}`}
                                      className="bg-purple-50 hover:bg-purple-100 text-[#5C00DF] border border-purple-200 py-2 rounded-xl text-[11px] font-bold text-center"
                                    >
                                      Call {ad.phone}
                                    </a>
                                  </div>
                                </div>
                              );
                            })}
                        </div>
                      </>
                    )}
                  </div>
                )}

                {parentTab === 'chat' && (
                  <div className="flex flex-col h-full space-y-2.5">
                    <div className="bg-white rounded-2xl p-3 border border-[#EDE9FE] flex items-center justify-between">
                      <div>
                        <p className="text-xs font-extrabold text-stone-900">
                          {activeHouse.teacher} • {activeHouse.name}
                        </p>
                        <p className="text-[10px] text-emerald-700 font-semibold">
                          Direct Private Classroom Thread
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2 flex-1">
                      {activeChildMessages.map((m) => (
                        <div
                          key={m.id}
                          className={`p-3 rounded-2xl text-xs max-w-[85%] ${
                            m.isTeacher
                              ? 'bg-white border border-[#EDE9FE] text-stone-800 mr-auto'
                              : 'bg-[#6D28D9] text-white ml-auto'
                          }`}
                        >
                          <p
                            className={`text-[10px] font-bold mb-1 ${
                              m.isTeacher ? 'text-[#6D28D9]' : 'text-purple-200'
                            }`}
                          >
                            {m.sender} • {m.time}
                          </p>
                          <p className="leading-relaxed">{m.text}</p>
                        </div>
                      ))}
                    </div>

                    <form onSubmit={handleSendMessage} className="flex items-center gap-1.5 pt-1">
                      <input
                        type="text"
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        placeholder={`Message ${activeHouse.teacher}...`}
                        className="flex-1 bg-white border border-purple-200 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:border-[#5C00DF]"
                      />
                      <button
                        type="submit"
                        className="bg-[#5C00DF] text-white p-2.5 rounded-xl"
                      >
                        <Send className="w-4 h-4" />
                      </button>
                    </form>
                  </div>
                )}

                {parentTab === 'profile' && (
                  <div className="space-y-3">
                    <div className="bg-white rounded-2xl p-3.5 border border-[#EDE9FE] space-y-2.5">
                      <h2 className="text-xs font-extrabold text-[#5C00DF] flex items-center gap-1.5">
                        <ShieldCheck className="w-4 h-4" />
                        <span>Malawi Data Protection Act (2024) Consent</span>
                      </h2>
                      {[
                        {
                          key: 'photos',
                          label: 'Private Classroom Activity Photos',
                          desc: 'Allow teachers to share private learning photos of your child.',
                        },
                        {
                          key: 'emergencyCare',
                          label: 'Emergency First-Aid & Clinic Authorization',
                          desc: 'Authorize certified Sekani staff to administer first aid if needed.',
                        },
                        {
                          key: 'smsAlerts',
                          label: 'Automated SMS Attendance Fallback',
                          desc: `Send SMS to ${
                            activeChild.guardianPhone || '+265 999 099 910'
                          } if child is not checked in by 9:00 AM.`,
                        },
                      ].map((item) => (
                        <label
                          key={item.key}
                          className="flex items-start justify-between gap-3 p-2.5 rounded-xl bg-[#FAF8FF] border border-purple-100 cursor-pointer"
                        >
                          <div>
                            <p className="text-xs font-bold text-stone-900">{item.label}</p>
                            <p className="text-[10px] text-stone-500 mt-0.5">{item.desc}</p>
                          </div>
                          <input
                            type="checkbox"
                            checked={consent[item.key]}
                            onChange={(e) =>
                              setConsent((prev) => ({
                                ...prev,
                                [item.key]: e.target.checked,
                              }))
                            }
                            className="mt-1 accent-[#5C00DF]"
                          />
                        </label>
                      ))}
                    </div>

                    <div className="bg-white rounded-2xl p-3.5 border border-[#EDE9FE] space-y-2">
                      <h3 className="text-xs font-extrabold text-stone-900">
                        Verified Gate Collectors ({activeChild.name})
                      </h3>
                      {activeChildPickups.map((p) => (
                        <div
                          key={p.id}
                          className="flex items-center justify-between text-xs border-b border-stone-100 pb-1.5 last:border-none"
                        >
                          <div>
                            <p className="font-bold text-stone-800">{p.name}</p>
                            <p className="text-[10px] text-stone-500">
                              {p.relation} • ID: {p.idNumber}
                            </p>
                          </div>
                          <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                            Whitelisted
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="bg-white border-t border-purple-100 px-2 py-1.5 grid grid-cols-6 shrink-0">
                {[
                  { id: 'today', label: 'Today', icon: Home },
                  { id: 'activities', label: 'Events', icon: Calendar, badge: pendingActivitiesCount },
                  { id: 'fees', label: 'Fees', icon: CreditCard },
                  { id: 'shop', label: 'Shop', icon: ShoppingBag },
                  { id: 'chat', label: 'Chat', icon: MessageCircle },
                  { id: 'profile', label: 'Safety', icon: ShieldCheck },
                ].map((tab) => {
                  const Icon = tab.icon;
                  const active = parentTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setParentTab(tab.id)}
                      className={`flex flex-col items-center justify-center py-1 rounded-xl relative ${
                        active ? 'text-[#5C00DF] font-extrabold' : 'text-stone-400 font-medium'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span className="text-[9px] mt-0.5">{tab.label}</span>
                      {tab.badge > 0 && (
                        <span className="absolute top-0.5 right-2.5 w-3.5 h-3.5 rounded-full bg-[#C40911] text-white text-[8px] font-bold flex items-center justify-center">
                          {tab.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {role === 'teacher' && (
            <div className="flex-1 flex flex-col overflow-hidden">
              <div className="bg-[#1524E1] text-white px-4 py-3 shrink-0 space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-blue-200 font-bold">
                      Sekani Educator Console
                    </span>
                    <h1 className="text-sm font-extrabold">4 Flower Houses Classroom</h1>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {offlineQueue.length > 0 && (
                      <span className="bg-amber-400 text-stone-900 text-[10px] font-extrabold px-2 py-1 rounded-full">
                        {offlineQueue.length} Queued Offline
                      </span>
                    )}
                    <button
                      onClick={() => handleLockRole('teacher')}
                      className="bg-white/15 hover:bg-white/25 text-white p-1.5 rounded-xl"
                      title="Lock Teacher Mode"
                    >
                      <Lock className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="flex gap-1.5 overflow-x-auto pb-0.5">
                  {CLASSROOMS.map((cls) => (
                    <button
                      key={cls.id}
                      onClick={() => {
                        setSelectedClassId(cls.id);
                        const firstInHouse = students.find((s) => s.classId === cls.id);
                        if (firstInHouse) {
                          setTeacherStudentId(firstInHouse.id);
                          setTeacherReplyStudentId(firstInHouse.id);
                        }
                      }}
                      className={`px-2.5 py-1 rounded-xl text-[10px] font-bold shrink-0 transition ${
                        selectedClassId === cls.id
                          ? 'bg-white text-[#1524E1]'
                          : 'bg-white/15 text-white'
                      }`}
                    >
                      {cls.name.replace(' House', '')}
                    </button>
                  ))}
                </div>
              </div>

              <div className="px-3.5 pt-2.5 shrink-0">
                <div className="grid grid-cols-2 gap-1.5 bg-blue-100/70 p-1 rounded-2xl">
                  <button
                    onClick={() => setTeacherSubTab('care')}
                    className={`py-1.5 rounded-xl text-xs font-bold transition ${
                      teacherSubTab === 'care'
                        ? 'bg-white text-[#1524E1] shadow-2xs'
                        : 'text-stone-600'
                    }`}
                  >
                    Care Logs & Gate Roll
                  </button>
                  <button
                    onClick={() => setTeacherSubTab('inbox')}
                    className={`py-1.5 rounded-xl text-xs font-bold transition ${
                      teacherSubTab === 'inbox'
                        ? 'bg-white text-[#1524E1] shadow-2xs'
                        : 'text-stone-600'
                    }`}
                  >
                    Parent Inbox & Meds
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-3.5 space-y-3">
                {teacherSubTab === 'inbox' ? (
                  <div className="space-y-3">
                    <div className="bg-white rounded-2xl p-3.5 border border-[#EDE9FE] space-y-2 shadow-2xs">
                      <h3 className="text-xs font-bold text-[#1524E1] flex items-center gap-1.5">
                        <CalendarOff className="w-4 h-4" />
                        <span>Today’s Absence & Late Drop-Off Notices</span>
                      </h3>
                      {houseAbsenceNotices.length > 0 ? (
                        <div className="space-y-1.5">
                          {houseAbsenceNotices.map((notice) => (
                            <div
                              key={notice.id || notice.studentId}
                              className="bg-blue-50 border border-blue-200 rounded-xl p-2.5 text-xs space-y-0.5"
                            >
                              <p className="font-bold text-stone-900">
                                {notice.studentName} • {notice.reason}
                              </p>
                              <p className="text-[11px] text-stone-600">
                                "{notice.note}" ({notice.time})
                              </p>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-[11px] text-stone-500">
                          No parent absence notices reported for this House today.
                        </p>
                      )}
                    </div>

                    <div className="bg-white rounded-2xl p-3.5 border border-[#EDE9FE] space-y-2 shadow-2xs">
                      <h3 className="text-xs font-bold text-[#C40911] flex items-center gap-1.5">
                        <Pill className="w-4 h-4" />
                        <span>Signed Medication Authorizations</span>
                      </h3>
                      {houseMedAuthorizations.length === 0 ? (
                        <p className="text-[11px] text-stone-500">
                          No active medication charts in this House today.
                        </p>
                      ) : (
                        houseMedAuthorizations.map((m) => (
                          <div
                            key={m.id}
                            className="bg-red-50/60 border border-red-200 rounded-xl p-2.5 text-xs space-y-1.5"
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-bold text-stone-900">{m.medName}</span>
                              <span className="text-[10px] font-bold text-[#C40911]">
                                {m.administeredLog}
                              </span>
                            </div>
                            <p className="text-[11px] text-stone-600">
                              Dosage: {m.dosage} (Signed by {m.authorizedBy})
                            </p>
                            <button
                              onClick={() => handleAdministerMed(m.id)}
                              className="bg-[#C40911] text-white px-2.5 py-1 rounded-lg text-[10px] font-bold"
                            >
                              Log Dose Given Now
                            </button>
                          </div>
                        ))
                      )}
                    </div>

                    <div className="bg-white rounded-2xl p-3.5 border border-[#EDE9FE] space-y-2 shadow-2xs">
                      <div className="flex items-center justify-between">
                        <h3 className="text-xs font-bold text-stone-900">Parent Messages</h3>
                        <select
                          value={teacherReplyStudentId}
                          onChange={(e) => setTeacherReplyStudentId(e.target.value)}
                          className="bg-purple-50 border border-purple-200 rounded-lg px-2 py-1 text-[10px] font-bold text-[#5C00DF]"
                        >
                          {(selectedHouseStudents.length > 0
                            ? selectedHouseStudents
                            : students
                          ).map((st) => (
                            <option key={st.id} value={st.id}>
                              To: {st.guardianName} ({st.name})
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="space-y-1.5 max-h-40 overflow-y-auto">
                        {messages.map((m) => (
                          <div
                            key={m.id}
                            className="p-2 rounded-xl bg-[#FAF8FF] border border-purple-100 text-[11px]"
                          >
                            <p className="font-bold text-[#5C00DF]">
                              {m.sender} • {m.time}
                            </p>
                            <p className="text-stone-700">{m.text}</p>
                          </div>
                        ))}
                      </div>
                      <form onSubmit={handleTeacherSendReply} className="flex items-center gap-1.5 pt-1">
                        <input
                          type="text"
                          value={teacherReplyText}
                          onChange={(e) => setTeacherReplyText(e.target.value)}
                          placeholder="Reply to parent message..."
                          className="flex-1 bg-[#FAF8FF] border border-purple-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-[#5C00DF]"
                        />
                        <button
                          type="submit"
                          className="bg-[#5C00DF] hover:bg-[#4B00B5] text-white p-2.5 rounded-xl transition"
                        >
                          <Send className="w-4 h-4" />
                        </button>
                      </form>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="bg-white rounded-2xl p-3.5 border border-[#EDE9FE] space-y-2.5 shadow-2xs">
                      <div className="flex items-center justify-between">
                        <h2 className="text-xs font-extrabold text-stone-900">
                          Post Live Care Update
                        </h2>
                        <select
                          value={teacherStudentId}
                          onChange={(e) => setTeacherStudentId(e.target.value)}
                          className="bg-purple-50 border border-purple-200 rounded-xl px-2 py-1 text-[11px] font-bold text-[#5C00DF]"
                        >
                          {(selectedHouseStudents.length > 0
                            ? selectedHouseStudents
                            : students
                          ).map((st) => (
                            <option key={st.id} value={st.id}>
                              {st.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      <input
                        type="text"
                        value={teacherNote}
                        onChange={(e) => setTeacherNote(e.target.value)}
                        placeholder="Optional custom note (or tap template below)..."
                        className="w-full bg-[#FAF8FF] border border-purple-200 rounded-xl px-3 py-2 text-xs focus:outline-none"
                      />

                      <div className="flex items-center justify-between gap-2">
                        <label className="inline-flex items-center gap-1.5 bg-purple-50 hover:bg-purple-100 text-[#5C00DF] px-3 py-1.5 rounded-xl text-[11px] font-bold cursor-pointer">
                          <Camera className="w-3.5 h-3.5" />
                          <span>{teacherPhotoPreview ? 'Change Photo' : 'Attach Photo'}</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleTeacherPhotoSelect}
                            className="hidden"
                          />
                        </label>
                        {teacherPhotoPreview && (
                          <button
                            onClick={() => setTeacherPhotoPreview('')}
                            className="text-[10px] font-bold text-[#C40911]"
                          >
                            Remove Photo
                          </button>
                        )}
                      </div>

                      {teacherPhotoPreview && (
                        <img
                          src={teacherPhotoPreview}
                          alt="Preview"
                          className="w-full h-28 object-cover rounded-xl border border-purple-200"
                        />
                      )}

                      <div className="grid grid-cols-2 gap-1.5">
                        {QUICK_TEMPLATES.map((tpl) => (
                          <button
                            key={tpl.id}
                            onClick={() =>
                              handleLogTeacherUpdate(tpl.type, tpl.title, tpl.description)
                            }
                            className="p-2 rounded-xl bg-[#FAF8FF] hover:bg-purple-50 border border-purple-200 text-left transition"
                          >
                            <p className="text-[11px] font-extrabold text-[#5C00DF]">{tpl.label}</p>
                            <p className="text-[9px] text-stone-500 line-clamp-1">
                              {tpl.description}
                            </p>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="bg-white rounded-2xl p-3.5 border border-[#EDE9FE] space-y-2 shadow-2xs">
                      <h3 className="text-xs font-extrabold text-stone-900">
                        {CLASSROOMS.find((c) => c.id === selectedClassId)?.name} Roll Call
                      </h3>
                      {students
                        .filter((s) => s.classId === selectedClassId)
                        .map((student) => (
                          <div
                            key={student.id}
                            className="flex items-center justify-between p-2.5 rounded-xl bg-[#FAF8FF] border border-purple-100"
                          >
                            <div>
                              <div className="flex items-center gap-1.5">
                                <p className="text-xs font-extrabold text-stone-900">
                                  {student.name}
                                </p>
                                {student.allergy !== 'None' && (
                                  <span className="bg-red-100 text-[#C40911] text-[9px] font-extrabold px-1.5 py-0.5 rounded-full">
                                    Allergy: {student.allergy}
                                  </span>
                                )}
                              </div>
                              <p className="text-[10px] text-stone-500">{student.checkInTime}</p>
                            </div>
                            <button
                              onClick={() => {
                                const pickups = getPickupsForChild(student);
                                setSelectedCollector(pickups[0].name);
                                setCheckInModalStudent(student);
                              }}
                              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                                student.status === 'in'
                                  ? 'bg-amber-100 text-amber-900 hover:bg-amber-200'
                                  : 'bg-purple-100 text-[#5B21B6] hover:bg-purple-200'
                              }`}
                            >
                              {student.status === 'in' ? 'Sign Out' : 'Check In'}
                            </button>
                          </div>
                        ))}
                    </div>
                  </>
                )}
              </div>
            </div>
          )}

          {role === 'finance' && (
            <div className="flex-1 flex flex-col overflow-hidden">
              <div className="bg-emerald-800 text-white px-4 py-3 shrink-0 space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-emerald-200 font-bold">
                      Sekani Bursar Office
                    </span>
                    <h1 className="text-sm font-extrabold">Finance & Accounts Portal</h1>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={handleExportFinanceCSV}
                      className="bg-white text-emerald-900 px-2.5 py-1.5 rounded-xl text-[10px] font-extrabold flex items-center gap-1 shadow-xs"
                      title="Export CSV Report"
                    >
                      <FileSpreadsheet className="w-3.5 h-3.5" />
                      <span>CSV</span>
                    </button>
                    <button
                      onClick={() => handleLockRole('finance')}
                      className="bg-white/15 hover:bg-white/25 text-white p-1.5 rounded-xl"
                      title="Lock Finance Portal"
                    >
                      <Lock className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-1">
                  {[
                    { id: 'income', label: 'Income' },
                    { id: 'expenses', label: 'Expenses' },
                    { id: 'reconcile', label: `Verify (${pendingVerificationFees.length})` },
                    { id: 'reports', label: 'Reports' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setFinanceSubTab(tab.id)}
                      className={`py-1.5 rounded-xl text-[10px] font-bold transition ${
                        financeSubTab === tab.id
                          ? 'bg-white text-emerald-900'
                          : 'bg-white/15 text-emerald-100'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-3.5 space-y-3">
                {financeSubTab === 'income' && (
                  <>
                    <form
                      onSubmit={handleCreateInvoice}
                      className="bg-white rounded-2xl p-3.5 border border-emerald-200 space-y-2 shadow-2xs"
                    >
                      <h3 className="text-xs font-extrabold text-emerald-800 flex items-center gap-1.5">
                        <Plus className="w-4 h-4" />
                        <span>Issue Invoice / Receivable</span>
                      </h3>
                      <select
                        value={newFeeStudentId}
                        onChange={(e) => setNewFeeStudentId(e.target.value)}
                        className="w-full bg-[#FAF8FF] border border-emerald-200 rounded-xl px-3 py-2 text-xs font-semibold"
                      >
                        {students.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.name} ({CLASSROOMS.find((c) => c.id === s.classId)?.name})
                          </option>
                        ))}
                      </select>
                      <input
                        type="text"
                        required
                        value={newFeeTitle}
                        onChange={(e) => setNewFeeTitle(e.target.value)}
                        placeholder="Description (e.g. Term 2 Bus Fee, Late Pickup)"
                        className="w-full bg-[#FAF8FF] border border-emerald-200 rounded-xl px-3 py-2 text-xs"
                      />
                      <div className="grid grid-cols-3 gap-1.5">
                        <select
                          value={newFeeCategory}
                          onChange={(e) => setNewFeeCategory(e.target.value)}
                          className="bg-[#FAF8FF] border border-emerald-200 rounded-xl px-2 py-2 text-[10px] font-bold"
                        >
                          <option>Tuition</option>
                          <option>Transport</option>
                          <option>Uniforms</option>
                          <option>Excursion / Levy</option>
                          <option>Admissions</option>
                          <option>Late Pickup</option>
                          <option>Marketplace Ad</option>
                        </select>
                        <input
                          type="number"
                          required
                          value={newFeeAmount}
                          onChange={(e) => setNewFeeAmount(e.target.value)}
                          placeholder="MWK"
                          className="bg-[#FAF8FF] border border-emerald-200 rounded-xl px-2.5 py-2 text-xs"
                        />
                        <input
                          type="number"
                          min="0"
                          max="100"
                          value={newFeeDiscount}
                          onChange={(e) => setNewFeeDiscount(e.target.value)}
                          placeholder="% Rebate"
                          className="bg-[#FAF8FF] border border-emerald-200 rounded-xl px-2 py-2 text-xs"
                        />
                      </div>
                      <button
                        type="submit"
                        className="w-full bg-emerald-700 hover:bg-emerald-800 text-white py-2.5 rounded-xl text-xs font-bold"
                      >
                        Create Invoice & Sync to Parent
                      </button>
                    </form>

                    <div className="bg-white rounded-2xl p-3.5 border border-[#EDE9FE] space-y-2 shadow-2xs">
                      <h3 className="text-xs font-extrabold text-stone-900">
                        Receivables Ledger ({fees.length} Invoices)
                      </h3>
                      {fees.map((inv) => (
                        <div
                          key={inv.id}
                          className="p-2.5 rounded-xl bg-[#FAF8FF] border border-purple-100 text-xs flex items-center justify-between gap-2"
                        >
                          <div className="min-w-0">
                            <p className="font-extrabold text-stone-900 truncate">{inv.title}</p>
                            <p className="text-[10px] text-stone-500">
                              {inv.category || 'Fees'} • {inv.ref} • {inv.date}
                            </p>
                          </div>
                          <div className="text-right shrink-0">
                            <p className="font-black text-emerald-800">
                              MWK {Number(inv.amountMWK || 0).toLocaleString()}
                            </p>
                            <span
                              className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                                inv.status === 'Paid'
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : inv.status === 'Pending Verification'
                                  ? 'bg-blue-100 text-[#1524E1]'
                                  : 'bg-amber-100 text-amber-800'
                              }`}
                            >
                              {inv.status}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>

                    {shopOrders.length > 0 && (
                      <div className="bg-white rounded-2xl p-3.5 border border-[#EDE9FE] space-y-2 shadow-2xs">
                        <h3 className="text-xs font-extrabold text-[#5C00DF]">
                          Uniform Shop Income ({shopOrders.length} Orders)
                        </h3>
                        {shopOrders.map((o) => (
                          <div
                            key={o.id}
                            className="p-2 rounded-xl bg-purple-50 border border-purple-100 text-xs flex justify-between"
                          >
                            <span className="font-semibold truncate pr-2">
                              {o.studentName} — {o.itemsSummary}
                            </span>
                            <span className="font-black text-[#5C00DF] shrink-0">
                              MWK {o.totalMWK.toLocaleString()}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </>
                )}

                {financeSubTab === 'expenses' && (
                  <>
                    <form
                      onSubmit={handleAddExpense}
                      className="bg-white rounded-2xl p-3.5 border border-red-200 space-y-2 shadow-2xs"
                    >
                      <h3 className="text-xs font-extrabold text-[#C40911] flex items-center gap-1.5">
                        <Receipt className="w-4 h-4" />
                        <span>Log Expense / Petty Cash</span>
                      </h3>
                      <input
                        type="text"
                        required
                        value={newExpTitle}
                        onChange={(e) => setNewExpTitle(e.target.value)}
                        placeholder="Expense description (e.g. ESCOM Units, Bus Diesel)"
                        className="w-full bg-[#FAF8FF] border border-red-200 rounded-xl px-3 py-2 text-xs"
                      />
                      <div className="grid grid-cols-2 gap-1.5">
                        <select
                          value={newExpCategory}
                          onChange={(e) => setNewExpCategory(e.target.value)}
                          className="bg-[#FAF8FF] border border-red-200 rounded-xl px-2 py-2 text-[11px] font-semibold"
                        >
                          {EXPENSE_CATEGORIES.map((c) => (
                            <option key={c}>{c}</option>
                          ))}
                        </select>
                        <input
                          type="number"
                          required
                          value={newExpAmount}
                          onChange={(e) => setNewExpAmount(e.target.value)}
                          placeholder="Amount (MWK)"
                          className="bg-[#FAF8FF] border border-red-200 rounded-xl px-3 py-2 text-xs"
                        />
                      </div>
                      <select
                        value={newExpMethod}
                        onChange={(e) => setNewExpMethod(e.target.value)}
                        className="w-full bg-[#FAF8FF] border border-red-200 rounded-xl px-3 py-2 text-xs font-semibold"
                      >
                        {PAYMENT_CHANNELS.map((ch) => (
                          <option key={ch}>{ch}</option>
                        ))}
                      </select>

                      <div className="flex items-center justify-between gap-2">
                        <label className="inline-flex items-center gap-1.5 bg-red-50 hover:bg-red-100 text-[#C40911] px-3 py-1.5 rounded-xl text-[11px] font-bold cursor-pointer">
                          <Camera className="w-3.5 h-3.5" />
                          <span>{newExpReceiptUrl ? 'Change Receipt' : 'Upload Receipt Photo'}</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleExpenseReceiptUpload}
                            className="hidden"
                          />
                        </label>
                        {newExpReceiptUrl && (
                          <button
                            type="button"
                            onClick={() => setNewExpReceiptUrl('')}
                            className="text-[10px] font-bold text-stone-500"
                          >
                            Remove
                          </button>
                        )}
                      </div>

                      {newExpReceiptUrl && (
                        <img
                          src={newExpReceiptUrl}
                          alt="Receipt preview"
                          className="w-full h-24 object-cover rounded-xl border border-red-200"
                        />
                      )}

                      <p className="text-[10px] text-stone-500">
                        Expenses of <strong>MWK 100,000+</strong> automatically go to the Director for approval.
                      </p>

                      <button
                        type="submit"
                        className="w-full bg-[#C40911] hover:bg-red-700 text-white py-2.5 rounded-xl text-xs font-bold"
                      >
                        Submit Expense Entry
                      </button>
                    </form>

                    <div className="bg-white rounded-2xl p-3.5 border border-[#EDE9FE] space-y-2 shadow-2xs">
                      <h3 className="text-xs font-extrabold text-stone-900">
                        Expense Ledger ({expenses.length} Entries)
                      </h3>
                      {expenses.map((exp) => (
                        <div
                          key={exp.id}
                          className="p-2.5 rounded-xl bg-[#FAF8FF] border border-purple-100 text-xs space-y-1.5"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <p className="font-extrabold text-stone-900 truncate">{exp.title}</p>
                              <p className="text-[10px] text-stone-500">
                                {exp.category} • {exp.method} • {exp.date}
                              </p>
                            </div>
                            <span className="font-black text-[#C40911] shrink-0">
                              -MWK {Number(exp.amountMWK || 0).toLocaleString()}
                            </span>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1.5">
                              <span
                                className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                                  exp.status === 'Approved & Paid'
                                    ? 'bg-emerald-100 text-emerald-800'
                                    : 'bg-amber-100 text-amber-800'
                                }`}
                              >
                                {exp.status}
                              </span>
                              {exp.receiptUrl && (
                                <button
                                  type="button"
                                  onClick={() => setPreviewImageUrl(exp.receiptUrl)}
                                  className="text-[10px] font-bold text-[#1524E1] underline"
                                >
                                  View Receipt
                                </button>
                              )}
                            </div>
                            <button
                              type="button"
                              onClick={() => handleDeleteExpense(exp.id)}
                              className="p-1 rounded-lg bg-red-50 text-[#C40911]"
                              title="Delete expense"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                )}

                {financeSubTab === 'reconcile' && (
                  <>
                    <div className="bg-white rounded-2xl p-3.5 border border-[#EDE9FE] space-y-2 shadow-2xs">
                      <h3 className="text-xs font-extrabold text-emerald-800">
                        Malawi Channel Balances (Verified Paid)
                      </h3>
                      <div className="grid grid-cols-2 gap-2">
                        {PAYMENT_CHANNELS.map((ch) => (
                          <div
                            key={ch}
                            className="p-2.5 rounded-xl bg-emerald-50/70 border border-emerald-200"
                          >
                            <p className="text-[10px] font-bold text-stone-600 truncate">{ch}</p>
                            <p className="text-xs font-black text-emerald-900 mt-0.5">
                              MWK {(channelBalances[ch] || 0).toLocaleString()}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-white rounded-2xl p-3.5 border border-blue-200 space-y-2 shadow-2xs">
                      <h3 className="text-xs font-extrabold text-[#1524E1] flex items-center gap-1.5">
                        <CheckSquare className="w-4 h-4" />
                        <span>Proof Verification Queue ({pendingVerificationFees.length})</span>
                      </h3>
                      {pendingVerificationFees.length === 0 ? (
                        <p className="text-[11px] text-stone-500">
                          All uploaded payment proofs have been verified!
                        </p>
                      ) : (
                        pendingVerificationFees.map((f) => (
                          <div
                            key={f.id}
                            className="p-2.5 rounded-xl bg-blue-50/60 border border-blue-200 text-xs space-y-1.5"
                          >
                            <div className="flex justify-between font-bold">
                              <span className="truncate pr-2">{f.title}</span>
                              <span className="text-[#1524E1] shrink-0">
                                MWK {Number(f.amountMWK || 0).toLocaleString()}
                              </span>
                            </div>
                            <p className="text-[10px] text-stone-600">
                              Ref: {f.ref} • {f.method}
                            </p>
                            <div className="flex items-center justify-between">
                              {f.proofUrl ? (
                                <button
                                  type="button"
                                  onClick={() => setPreviewImageUrl(f.proofUrl)}
                                  className="text-[10px] font-bold text-[#5C00DF] underline"
                                >
                                  View Uploaded Proof
                                </button>
                              ) : (
                                <span className="text-[10px] text-stone-400">No screenshot</span>
                              )}
                              <button
                                type="button"
                                onClick={() => handleVerifyPayment(f.id)}
                                className="bg-emerald-700 text-white px-3 py-1 rounded-lg text-[10px] font-bold"
                              >
                                Verify & Mark Paid
                              </button>
                            </div>
                          </div>
                        ))
                      )}
                    </div>

                    <div className="bg-white rounded-2xl p-3.5 border border-amber-200 space-y-2 shadow-2xs">
                      <div className="flex items-center justify-between">
                        <h3 className="text-xs font-extrabold text-amber-800">
                          Overdue Arrears & Reminders
                        </h3>
                        <select
                          value={arrearsHouseFilter}
                          onChange={(e) => setArrearsHouseFilter(e.target.value)}
                          className="bg-amber-50 border border-amber-200 rounded-lg px-2 py-1 text-[10px] font-bold"
                        >
                          <option value="all">All Houses</option>
                          {CLASSROOMS.map((c) => (
                            <option key={c.id} value={c.id}>
                              {c.name.replace(' House', '')}
                            </option>
                          ))}
                        </select>
                      </div>
                      {fees
                        .filter((f) => {
                          if (f.status === 'Paid') return false;
                          if (arrearsHouseFilter === 'all') return true;
                          const st = students.find((s) => s.id === f.studentId);
                          return st?.classId === arrearsHouseFilter;
                        })
                        .map((f) => {
                          const st = students.find((s) => s.id === f.studentId);
                          const waPhone = (st?.guardianPhone || '').replace(/\D/g, '');
                          const waText = encodeURIComponent(
                            `Hello from Sekani Kindergarten! Friendly reminder that ${f.title} (MWK ${Number(f.amountMWK || 0).toLocaleString()}) is pending. Thank you!`
                          );
                          return (
                            <div
                              key={f.id}
                              className="p-2.5 rounded-xl bg-amber-50/70 border border-amber-200 text-xs flex items-center justify-between gap-2"
                            >
                              <div className="min-w-0">
                                <p className="font-bold text-stone-900 truncate">{f.title}</p>
                                <p className="text-[10px] text-amber-900 font-bold">
                                  MWK {Number(f.amountMWK || 0).toLocaleString()} • {f.status}
                                </p>
                              </div>
                              <a
                                href={`https://wa.me/265${waPhone.slice(-9)}?text=${waText}`}
                                target="_blank"
                                rel="noreferrer"
                                className="bg-emerald-600 text-white px-2.5 py-1 rounded-lg text-[10px] font-bold shrink-0"
                              >
                                WhatsApp
                              </a>
                            </div>
                          );
                        })}
                    </div>
                  </>
                )}

                {financeSubTab === 'reports' && (
                  <div className="space-y-3">
                    <div className="bg-gradient-to-br from-emerald-800 to-teal-700 text-white rounded-2xl p-4 space-y-2 shadow-sm">
                      <p className="text-[10px] uppercase tracking-wider text-emerald-200 font-bold">
                        Live Term 2 Profit & Loss (P&L)
                      </p>
                      <div className="grid grid-cols-2 gap-2 pt-1">
                        <div>
                          <p className="text-[10px] text-emerald-200">Total Verified Income</p>
                          <p className="text-base font-black">
                            MWK {totalIncomeMWK.toLocaleString()}
                          </p>
                        </div>
                        <div>
                          <p className="text-[10px] text-emerald-200">Approved Expenses</p>
                          <p className="text-base font-black">
                            MWK {totalApprovedExpensesMWK.toLocaleString()}
                          </p>
                        </div>
                      </div>
                      <div className="border-t border-white/20 pt-2 flex items-center justify-between">
                        <span className="text-xs font-bold">Net Portal Balance</span>
                        <span className="text-sm font-black">
                          MWK {netCashFlowMWK.toLocaleString()}
                        </span>
                      </div>
                    </div>

                    <div className="bg-white rounded-2xl p-3.5 border border-[#EDE9FE] space-y-2 shadow-2xs">
                      <h3 className="text-xs font-extrabold text-stone-900 flex items-center gap-1.5">
                        <TrendingUp className="w-4 h-4 text-emerald-700" />
                        <span>Fee Collection Progress</span>
                      </h3>
                      <div className="flex justify-between text-xs font-bold">
                        <span>Collected: MWK {(collectedFeesMWK / 1000000).toFixed(2)}M</span>
                        <span className="text-stone-500">Target: 17.10M</span>
                      </div>
                      <div className="w-full h-3 bg-emerald-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-emerald-600 rounded-full"
                          style={{ width: `${Math.min(100, (collectedFeesMWK / 17100000) * 100)}%` }}
                        />
                      </div>
                      <p className="text-[11px] text-stone-600">
                        Outstanding Invoices in Portal:{' '}
                        <strong>MWK {totalPendingIncomeMWK.toLocaleString()}</strong>
                      </p>
                    </div>

                    <button
                      onClick={handleExportFinanceCSV}
                      className="w-full bg-[#5C00DF] hover:bg-[#4A00B5] text-white py-3 rounded-2xl text-xs font-extrabold flex items-center justify-center gap-2 shadow-sm"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download Full CSV / Excel Audit Report</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {role === 'admin' && (
            <div className="flex-1 flex flex-col overflow-hidden">
              <div className="bg-stone-900 text-white px-4 py-3 shrink-0 space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-purple-300 font-bold">
                      Sekani Administration
                    </span>
                    <h1 className="text-sm font-extrabold">Director Command Centre</h1>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="bg-[#C40911] text-white text-[10px] font-bold px-2.5 py-1 rounded-full">
                      Area 3/028
                    </span>
                    <button
                      onClick={() => handleLockRole('admin')}
                      className="bg-white/15 hover:bg-white/25 text-white p-1.5 rounded-xl"
                      title="Lock Director Portal"
                    >
                      <Lock className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-1.5">
                  {[
                    { id: 'overview', label: 'Overview' },
                    { id: 'students', label: `Students (${students.length})` },
                    { id: 'staff', label: `Team (${staffMembers.length})` },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setAdminSubTab(tab.id)}
                      className={`py-1.5 rounded-xl text-[11px] font-bold transition ${
                        adminSubTab === tab.id
                          ? 'bg-[#5C00DF] text-white'
                          : 'bg-white/10 text-stone-300'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-3.5 space-y-3">
                {adminSubTab === 'overview' && (
                  <>
                    <div className="grid grid-cols-2 gap-2.5">
                      <div className="bg-white p-3.5 rounded-2xl border border-[#EDE9FE] shadow-2xs">
                        <p className="text-[11px] text-stone-400 font-semibold">Today’s Attendance</p>
                        <p className="text-xl font-extrabold text-stone-900 mt-0.5">
                          {totalPresentCount}{' '}
                          <span className="text-xs font-normal text-stone-400">
                            / {students.length} enrolled
                          </span>
                        </p>
                        <span className="text-[10px] text-[#5C00DF] font-bold">
                          {students.length > 0
                            ? Math.round((totalPresentCount / students.length) * 100)
                            : 0}
                          % Present • 60 Cap
                        </span>
                      </div>

                      <div className="bg-white p-3.5 rounded-2xl border border-emerald-200 shadow-2xs">
                        <p className="text-[11px] text-stone-400 font-semibold">Net Cash (Portal)</p>
                        <p className="text-base font-extrabold text-emerald-800 mt-0.5">
                          MWK {netCashFlowMWK.toLocaleString()}
                        </p>
                        <button
                          onClick={() => handleSelectRole('finance')}
                          className="text-[10px] text-[#5C00DF] font-bold underline"
                        >
                          Open Finance Portal →
                        </button>
                      </div>
                    </div>

                    {pendingApprovalExpenses.length > 0 && (
                      <div className="bg-amber-50 rounded-2xl p-3.5 border border-amber-300 space-y-2 shadow-2xs">
                        <h3 className="text-xs font-extrabold text-amber-900 flex items-center gap-1.5">
                          <AlertTriangle className="w-4 h-4 text-[#C40911]" />
                          <span>Expenses Pending Your Approval ({pendingApprovalExpenses.length})</span>
                        </h3>
                        {pendingApprovalExpenses.map((exp) => (
                          <div
                            key={exp.id}
                            className="bg-white p-2.5 rounded-xl border border-amber-200 text-xs flex items-center justify-between gap-2"
                          >
                            <div className="min-w-0">
                              <p className="font-extrabold text-stone-900 truncate">{exp.title}</p>
                              <p className="text-[10px] text-stone-500">
                                {exp.category} • MWK {Number(exp.amountMWK || 0).toLocaleString()}
                              </p>
                            </div>
                            <button
                              onClick={() => handleApproveExpense(exp.id)}
                              className="bg-emerald-700 text-white px-2.5 py-1.5 rounded-lg text-[10px] font-bold shrink-0"
                            >
                              Approve
                            </button>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="bg-white rounded-2xl p-3.5 border border-[#EDE9FE] space-y-2 shadow-2xs">
                      <h3 className="text-xs font-extrabold text-[#5C00DF] flex items-center gap-1.5">
                        <ShoppingBag className="w-4 h-4" />
                        <span>Parent Marketplace Ads ({marketplaceAds.length})</span>
                      </h3>
                      {marketplaceAds.map((ad) => (
                        <div
                          key={ad.id}
                          className="p-2.5 rounded-xl bg-[#FAF8FF] border border-purple-100 text-xs space-y-1.5"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <p className="font-extrabold text-stone-900 truncate">
                                {ad.businessName} ({ad.plan})
                              </p>
                              <p className="text-[10px] text-stone-500 truncate">
                                {ad.ownerName} • MWK {Number(ad.totalMWK || 0).toLocaleString()}/mo
                              </p>
                            </div>
                            <span
                              className={`text-[9px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                                ad.status === 'Active'
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : ad.status === 'Paused'
                                  ? 'bg-stone-200 text-stone-700'
                                  : 'bg-amber-100 text-amber-800'
                              }`}
                            >
                              {ad.status}
                            </span>
                          </div>
                          <div className="flex items-center justify-end gap-1.5">
                            {ad.status !== 'Active' && (
                              <button
                                onClick={() => handleUpdateAdStatus(ad.id, 'Active')}
                                className="bg-emerald-700 text-white px-2.5 py-1 rounded-lg text-[10px] font-bold"
                              >
                                Approve
                              </button>
                            )}
                            {ad.status === 'Active' && (
                              <button
                                onClick={() => handleUpdateAdStatus(ad.id, 'Paused')}
                                className="bg-amber-100 text-amber-900 px-2.5 py-1 rounded-lg text-[10px] font-bold"
                              >
                                Pause
                              </button>
                            )}
                            <button
                              onClick={() => handleDeleteMarketplaceAd(ad.id)}
                              className="p-1 rounded-lg bg-red-50 text-[#C40911]"
                              title="Delete listing"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    <form
                      onSubmit={handleSendUrgentBroadcast}
                      className="bg-white rounded-2xl p-3.5 border border-red-200 space-y-2 shadow-2xs"
                    >
                      <h3 className="text-xs font-extrabold text-[#C40911] flex items-center gap-1.5">
                        <Megaphone className="w-4 h-4" />
                        <span>Send Urgent School-Wide Broadcast</span>
                      </h3>
                      <div className="flex gap-1.5">
                        <input
                          type="text"
                          value={broadcastInput}
                          onChange={(e) => setBroadcastInput(e.target.value)}
                          placeholder="e.g. Heavy rain alert: Early gate collection open..."
                          className="flex-1 bg-[#FAF8FF] border border-red-200 rounded-xl px-3 py-2 text-xs focus:outline-none"
                        />
                        <button
                          type="submit"
                          className="bg-[#C40911] text-white px-3 py-2 rounded-xl text-xs font-bold shrink-0"
                        >
                          Alert All
                        </button>
                      </div>
                    </form>

                    <div className="bg-white rounded-2xl p-3.5 border border-[#EDE9FE] space-y-2.5 shadow-2xs">
                      <h3 className="text-xs font-bold text-stone-800 flex items-center gap-1.5">
                        <Users className="w-4 h-4 text-[#6D28D9]" />
                        <span>4 Flower Houses Headcount ({students.length} Active / 60 Cap)</span>
                      </h3>
                      {CLASSROOMS.map((cls) => {
                        const houseStudents = students.filter((s) => s.classId === cls.id);
                        const present = houseStudents.filter((s) => s.status === 'in').length;
                        return (
                          <div key={cls.id} className="space-y-1">
                            <div className="flex justify-between text-xs">
                              <span className="font-bold text-stone-800">
                                {cls.name} ({cls.level}) — {cls.teacher}
                              </span>
                              <span className="font-semibold text-stone-600">
                                {present}/{houseStudents.length} (Cap {cls.total})
                              </span>
                            </div>
                            <div className="w-full h-2 bg-purple-100 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-[#5C00DF] rounded-full"
                                style={{
                                  width: `${Math.min(100, (present / cls.total) * 100)}%`,
                                }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <form
                      onSubmit={handleDirectorAddActivity}
                      className="bg-white rounded-2xl p-3.5 border border-[#EDE9FE] space-y-2 shadow-2xs"
                    >
                      <h3 className="text-xs font-extrabold text-stone-900">
                        Publish New Event / Permission Slip
                      </h3>
                      <div className="flex gap-1.5">
                        <input
                          type="text"
                          value={newEventTitle}
                          onChange={(e) => setNewEventTitle(e.target.value)}
                          placeholder="Event title (e.g. Swimming Gala)"
                          className="flex-1 bg-[#FAF8FF] border border-purple-200 rounded-xl px-3 py-2 text-xs"
                        />
                        <input
                          type="number"
                          value={newEventFee}
                          onChange={(e) => setNewEventFee(e.target.value)}
                          placeholder="MWK"
                          className="w-20 bg-[#FAF8FF] border border-purple-200 rounded-xl px-2 py-2 text-xs"
                        />
                      </div>
                      <button
                        type="submit"
                        className="w-full bg-[#5C00DF] text-white py-2 rounded-xl text-xs font-bold"
                      >
                        Publish to All Families
                      </button>
                    </form>

                    {shopOrders.length > 0 && (
                      <div className="bg-white rounded-2xl p-3.5 border border-[#EDE9FE] space-y-2 shadow-2xs">
                        <h3 className="text-xs font-extrabold text-stone-900">
                          Uniform Shop Orders ({shopOrders.length})
                        </h3>
                        {shopOrders.map((ord) => (
                          <div
                            key={ord.id}
                            className="p-2.5 rounded-xl bg-[#FAF8FF] border border-purple-100 text-xs space-y-1"
                          >
                            <div className="flex justify-between font-bold">
                              <span>
                                {ord.studentName} ({ord.houseName})
                              </span>
                              <span className="text-[#5C00DF]">
                                MWK {ord.totalMWK.toLocaleString()}
                              </span>
                            </div>
                            <p className="text-[11px] text-stone-600">{ord.itemsSummary}</p>
                            <div className="flex items-center justify-between pt-1">
                              <span className="text-[10px] font-bold text-emerald-700">
                                {ord.status}
                              </span>
                              {ord.status !== 'Ready for Gate Pickup' && (
                                <button
                                  onClick={() => handleMarkOrderReady(ord.id)}
                                  className="bg-[#1524E1] text-white px-2.5 py-1 rounded-lg text-[10px] font-bold"
                                >
                                  Mark Ready for Pickup
                                </button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="bg-purple-50 border border-purple-200 rounded-2xl p-3.5 flex items-start gap-2.5">
                      <ShieldCheck className="w-5 h-5 text-[#6D28D9] shrink-0 mt-0.5" />
                      <div className="text-xs text-purple-950">
                        <p className="font-bold">Malawi Data Protection Act (2024) Audit</p>
                        <p className="text-[11px] mt-0.5 text-purple-800">
                          {students.length}/{students.length} enrolled children have signed digital
                          guardian consent forms on file.
                        </p>
                      </div>
                    </div>
                  </>
                )}

                {adminSubTab === 'students' && (
                  <div className="space-y-3">
                    <form
                      onSubmit={handleEnrollStudent}
                      className="bg-white rounded-2xl p-3.5 border border-[#EDE9FE] space-y-2 shadow-2xs"
                    >
                      <h3 className="text-xs font-extrabold text-[#5C00DF] flex items-center gap-1.5">
                        <UserPlus className="w-4 h-4" />
                        <span>Enroll New Learner (Auto-Generates PIN)</span>
                      </h3>
                      <input
                        type="text"
                        required
                        value={newStudentName}
                        onChange={(e) => setNewStudentName(e.target.value)}
                        placeholder="Child's Full Name"
                        className="w-full bg-[#FAF8FF] border border-purple-200 rounded-xl px-3 py-2 text-xs"
                      />
                      <select
                        value={newStudentClass}
                        onChange={(e) => setNewStudentClass(e.target.value)}
                        className="w-full bg-[#FAF8FF] border border-purple-200 rounded-xl px-3 py-2 text-xs font-semibold"
                      >
                        {CLASSROOMS.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.name} — {c.level}
                          </option>
                        ))}
                      </select>
                      <div className="grid grid-cols-2 gap-1.5">
                        <input
                          type="text"
                          required
                          value={newGuardianName}
                          onChange={(e) => setNewGuardianName(e.target.value)}
                          placeholder="Guardian Name"
                          className="bg-[#FAF8FF] border border-purple-200 rounded-xl px-3 py-2 text-xs"
                        />
                        <input
                          type="tel"
                          required
                          value={newGuardianPhone}
                          onChange={(e) => setNewGuardianPhone(e.target.value)}
                          placeholder="Phone (0999...)"
                          className="bg-[#FAF8FF] border border-purple-200 rounded-xl px-3 py-2 text-xs"
                        />
                      </div>
                      <input
                        type="text"
                        value={newStudentAllergy}
                        onChange={(e) => setNewStudentAllergy(e.target.value)}
                        placeholder="Allergies (or None)"
                        className="w-full bg-[#FAF8FF] border border-purple-200 rounded-xl px-3 py-2 text-xs"
                      />
                      <button
                        type="submit"
                        className="w-full bg-[#5C00DF] text-white py-2.5 rounded-xl text-xs font-bold"
                      >
                        Save Learner & Generate Parent PIN
                      </button>
                    </form>

                    <div className="bg-white rounded-2xl p-3.5 border border-[#EDE9FE] space-y-2">
                      <h3 className="text-xs font-extrabold text-stone-900">
                        Enrolled Directory ({students.length} Learners)
                      </h3>
                      {students.length === 0 ? (
                        <p className="text-[11px] text-stone-500 text-center py-3">
                          No learners enrolled yet. Use the form above to add a learner.
                        </p>
                      ) : (
                        students.map((s) => {
                          const house = CLASSROOMS.find((c) => c.id === s.classId);
                          const pin = s.loginPin || '0000';
                          return (
                            <div
                              key={s.id}
                              className="p-2.5 rounded-xl bg-[#FAF8FF] border border-purple-100 text-xs space-y-2"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <div className="min-w-0">
                                  <p className="font-extrabold text-stone-900 truncate">{s.name}</p>
                                  <p className="text-[10px] text-stone-500 truncate">
                                    {house?.name} • {s.guardianName} ({s.guardianPhone})
                                  </p>
                                </div>
                                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-100 text-[#5C00DF] shrink-0">
                                  {s.qrCode}
                                </span>
                              </div>
                              <div className="flex items-center justify-between gap-1.5 pt-1 border-t border-purple-100/70">
                                <span className="text-[10px] font-bold text-stone-700">
                                  PIN: <span className="tracking-widest font-black text-[#5C00DF]">{pin}</span>
                                </span>
                                <div className="flex items-center gap-1.5 shrink-0">
                                  <a
                                    href={buildWhatsAppPinUrl(
                                      s.guardianPhone,
                                      s.guardianName,
                                      `Parent (${s.name})`,
                                      pin
                                    )}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-bold transition"
                                  >
                                    <MessageCircle className="w-3 h-3" />
                                    <span>Send PIN</span>
                                  </a>
                                  <button
                                    type="button"
                                    onClick={() => handleResetStudentPin(s.id)}
                                    className="p-1.5 rounded-lg bg-purple-100 hover:bg-purple-200 text-[#5C00DF] transition"
                                    title="Reset / Regenerate PIN"
                                  >
                                    <RefreshCw className="w-3 h-3" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleDeleteStudent(s.id)}
                                    className="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-[#C40911] transition"
                                    title={`Remove ${s.name}`}
                                    aria-label={`Delete ${s.name}`}
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </div>
                            </div>
                          );
                        })
                      )}
                    </div>
                  </div>
                )}

                {adminSubTab === 'staff' && (
                  <div className="space-y-3">
                    <div className="bg-white rounded-2xl p-3.5 border border-[#EDE9FE] space-y-2.5">
                      <h3 className="text-xs font-extrabold text-[#5C00DF]">
                        Teacher Profiles & Private PINs
                      </h3>
                      {staffMembers.length === 0 ? (
                        <p className="text-[11px] text-stone-500 text-center py-3">
                          No staff profiles listed yet. Use the form below to add an educator.
                        </p>
                      ) : (
                        staffMembers.map((st) => {
                          const pin = st.loginPin || '0000';
                          return (
                            <div
                              key={st.id}
                              className="p-3 rounded-2xl bg-[#FAF8FF] border border-purple-100 space-y-2"
                            >
                              <div className="flex items-center gap-3">
                                {st.photoUrl ? (
                                  <img
                                    src={st.photoUrl}
                                    alt={st.name}
                                    className="w-12 h-12 rounded-2xl object-cover border border-purple-200 shrink-0"
                                  />
                                ) : (
                                  <div className="w-12 h-12 rounded-2xl bg-purple-100 text-[#5C00DF] font-extrabold text-sm flex items-center justify-center shrink-0">
                                    {st.name.slice(0, 2).toUpperCase()}
                                  </div>
                                )}
                                <div className="flex-1 min-w-0">
                                  <p className="text-xs font-extrabold text-stone-900 truncate">
                                    {st.name}
                                  </p>
                                  <p className="text-[10px] font-semibold text-[#5C00DF] truncate">
                                    {st.role}
                                  </p>
                                  <label className="inline-flex items-center gap-1 mt-1 text-[10px] font-bold text-[#1524E1] cursor-pointer">
                                    <Upload className="w-3 h-3" />
                                    <span>{st.photoUrl ? 'Update Portrait' : 'Upload Photo'}</span>
                                    <input
                                      type="file"
                                      accept="image/*"
                                      onChange={(e) => handleStaffPhotoUpload(st.id, e)}
                                      className="hidden"
                                    />
                                  </label>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => handleDeleteStaffMember(st.id)}
                                  className="p-2 rounded-xl bg-red-50 hover:bg-red-100 text-[#C40911] transition shrink-0"
                                  title={`Remove ${st.name}`}
                                  aria-label={`Delete ${st.name}`}
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>

                              <div className="flex items-center justify-between gap-1.5 pt-2 border-t border-purple-100/70">
                                <span className="text-[10px] font-bold text-stone-700">
                                  Staff PIN: <span className="tracking-widest font-black text-[#1524E1]">{pin}</span>
                                </span>
                                <div className="flex items-center gap-1.5">
                                  <a
                                    href={buildWhatsAppPinUrl(
                                      st.phone || '',
                                      st.name,
                                      'Teacher',
                                      pin
                                    )}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-bold transition"
                                  >
                                    <MessageCircle className="w-3 h-3" />
                                    <span>Send PIN</span>
                                  </a>
                                  <button
                                    type="button"
                                    onClick={() => handleResetStaffPin(st.id)}
                                    className="p-1.5 rounded-lg bg-purple-100 hover:bg-purple-200 text-[#5C00DF] transition"
                                    title="Reset / Regenerate Staff PIN"
                                  >
                                    <RefreshCw className="w-3 h-3" />
                                  </button>
                                </div>
                              </div>
                            </div>
                          );
                        })
                      )}
                    </div>

                    <form
                      onSubmit={handleAddStaffMember}
                      className="bg-white rounded-2xl p-3.5 border border-[#EDE9FE] space-y-2"
                    >
                      <h3 className="text-xs font-extrabold text-stone-900">
                        Add Teaching Assistant / Educator
                      </h3>
                      <input
                        type="text"
                        required
                        value={newStaffName}
                        onChange={(e) => setNewStaffName(e.target.value)}
                        placeholder="Educator Name"
                        className="w-full bg-[#FAF8FF] border border-purple-200 rounded-xl px-3 py-2 text-xs"
                      />
                      <div className="grid grid-cols-2 gap-1.5">
                        <input
                          type="text"
                          required
                          value={newStaffRole}
                          onChange={(e) => setNewStaffRole(e.target.value)}
                          placeholder="House & Role"
                          className="bg-[#FAF8FF] border border-purple-200 rounded-xl px-3 py-2 text-xs"
                        />
                        <input
                          type="tel"
                          value={newStaffPhone}
                          onChange={(e) => setNewStaffPhone(e.target.value)}
                          placeholder="WhatsApp (0999...)"
                          className="bg-[#FAF8FF] border border-purple-200 rounded-xl px-3 py-2 text-xs"
                        />
                      </div>
                      <input
                        type="text"
                        value={newStaffQual}
                        onChange={(e) => setNewStaffQual(e.target.value)}
                        placeholder="Qualifications & First Aid"
                        className="w-full bg-[#FAF8FF] border border-purple-200 rounded-xl px-3 py-2 text-xs"
                      />
                      <button
                        type="submit"
                        className="w-full bg-[#5C00DF] text-white py-2 rounded-xl text-xs font-bold"
                      >
                        Add Educator & Generate PIN
                      </button>
                    </form>
                  </div>
                )}
              </div>
            </div>
          )}

          {previewImageUrl && (
            <div className="absolute inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
              <div className="bg-white rounded-3xl p-3 w-full space-y-2 shadow-2xl">
                <div className="flex items-center justify-between px-1">
                  <span className="text-xs font-extrabold text-stone-900">Uploaded Receipt / Proof</span>
                  <button
                    onClick={() => setPreviewImageUrl('')}
                    className="p-1.5 rounded-full bg-stone-100 text-stone-700"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <img
                  src={previewImageUrl}
                  alt="Uploaded document"
                  className="w-full max-h-96 object-contain rounded-2xl border border-stone-200"
                />
              </div>
            </div>
          )}

          {showQrModal && (
            <div className="absolute inset-0 bg-black/50 backdrop-blur-xs z-30 flex items-end p-3">
              <div className="bg-white w-full rounded-3xl p-4 shadow-2xl space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-extrabold text-stone-900 text-sm">
                      Express Gate Pickup Pass
                    </h3>
                    <p className="text-[11px] text-stone-500">
                      {activeChild.name} • {activeHouse.name}
                    </p>
                  </div>
                  <button
                    onClick={() => setShowQrModal(false)}
                    className="p-1.5 rounded-full bg-stone-100 text-stone-600"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="bg-[#FAF8FF] border border-purple-200 rounded-2xl p-4 text-center space-y-1.5">
                  <div className="w-24 h-24 mx-auto bg-white border-2 border-[#5C00DF] rounded-2xl flex items-center justify-center">
                    <QrCode className="w-16 h-16 text-[#5C00DF]" />
                  </div>
                  <p className="text-xs font-black tracking-widest text-stone-900">
                    {activeChild.qrCode}
                  </p>
                  <p className="text-[10px] text-stone-500">
                    Present at Sekani Area 3/028 Gate Security
                  </p>
                </div>

                <div className="space-y-2 max-h-52 overflow-y-auto">
                  {activeChildPickups.map((person) => (
                    <div
                      key={person.id}
                      className="border border-purple-100 rounded-xl p-2.5 flex items-center justify-between text-xs"
                    >
                      <div>
                        <p className="font-bold text-stone-900">{person.name}</p>
                        <p className="text-[11px] text-stone-500">
                          {person.relation} • ID: {person.idNumber}
                        </p>
                      </div>
                      <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full">
                        Verified
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {checkInModalStudent && (
            <div className="absolute inset-0 bg-black/50 backdrop-blur-xs z-30 flex items-end p-3">
              <div className="bg-white w-full rounded-3xl p-4 shadow-2xl space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-stone-900 text-base">
                      {checkInModalStudent.status === 'out'
                        ? `Check In: ${checkInModalStudent.name}`
                        : `Safe Sign-Out: ${checkInModalStudent.name}`}
                    </h3>
                    <p className="text-xs text-stone-500">
                      Select verified parent/guardian at the gate
                    </p>
                  </div>
                  <button
                    onClick={() => setCheckInModalStudent(null)}
                    className="p-1.5 rounded-full bg-stone-100 text-stone-600"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-1.5">
                  {getPickupsForChild(checkInModalStudent).map((person) => (
                    <button
                      key={person.id}
                      onClick={() => setSelectedCollector(person.name)}
                      className={`w-full p-2.5 rounded-xl border text-left text-xs flex items-center justify-between ${
                        selectedCollector === person.name
                          ? 'bg-purple-50 border-[#6D28D9] font-bold text-[#5B21B6]'
                          : 'border-stone-200 text-stone-700'
                      }`}
                    >
                      <span>
                        {person.name} ({person.relation})
                      </span>
                      <span className="text-[10px] text-stone-400">{person.idNumber}</span>
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => handleConfirmAttendance(checkInModalStudent)}
                  className="w-full bg-[#6D28D9] hover:bg-[#5B21B6] text-white py-3 rounded-xl text-xs font-bold"
                >
                  {checkInModalStudent.status === 'out'
                    ? 'Confirm Arrival & Notify Parent'
                    : 'Verify ID & Complete Safe Pickup'}
                </button>
              </div>
            </div>
          )}

          {showHealthModal && (
            <div className="absolute inset-0 bg-black/50 backdrop-blur-xs z-30 flex items-end p-3">
              <div className="bg-white w-full rounded-3xl p-4 shadow-2xl space-y-3 max-h-[85%] flex flex-col">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-extrabold text-stone-900 text-sm">
                      Health & Medication Chart ({activeChild.name})
                    </h3>
                    <p className="text-[11px] text-stone-500">
                      Allergy on file: <strong>{activeChild.allergy}</strong>
                    </p>
                  </div>
                  <button
                    onClick={() => setShowHealthModal(false)}
                    className="p-1.5 rounded-full bg-stone-100 text-stone-600"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <form onSubmit={handleAddMedAuthorization} className="space-y-2">
                  <input
                    type="text"
                    required
                    value={newMedName}
                    onChange={(e) => setNewMedName(e.target.value)}
                    placeholder="Medication name (e.g. Calpol Syrup)"
                    className="w-full bg-[#FAF8FF] border border-purple-200 rounded-xl px-3 py-2 text-xs"
                  />
                  <input
                    type="text"
                    required
                    value={newMedDosage}
                    onChange={(e) => setNewMedDosage(e.target.value)}
                    placeholder="Dosage & schedule (e.g. 5ml at 12:30 PM)"
                    className="w-full bg-[#FAF8FF] border border-purple-200 rounded-xl px-3 py-2 text-xs"
                  />
                  <button
                    type="submit"
                    className="w-full bg-[#C40911] text-white py-2.5 rounded-xl text-xs font-bold"
                  >
                    Sign & Authorize House Teacher
                  </button>
                </form>

                <div className="space-y-2 overflow-y-auto">
                  {activeChildMeds.map((m) => (
                    <div
                      key={m.id}
                      className="bg-[#FAF8FF] border border-purple-200 rounded-xl p-2.5 text-xs space-y-0.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-[#5C00DF]">{m.medName}</span>
                        <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">
                          {m.status}
                        </span>
                      </div>
                      <p className="text-[11px] text-stone-700">Dosage: {m.dosage}</p>
                      <p className="text-[10px] text-stone-400">
                        Signed by {m.authorizedBy} • {m.administeredLog}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {showAbsenceModal && (
            <div className="absolute inset-0 bg-black/50 backdrop-blur-xs z-30 flex items-end p-3">
              <div className="bg-white w-full rounded-3xl p-4 shadow-2xl space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-extrabold text-stone-900 text-sm">
                    Report Absence or Late Arrival
                  </h3>
                  <button
                    onClick={() => setShowAbsenceModal(false)}
                    className="p-1.5 rounded-full bg-stone-100 text-stone-600"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <form onSubmit={handleSubmitAbsence} className="space-y-2.5 text-xs">
                  <select
                    value={absenceReason}
                    onChange={(e) => setAbsenceReason(e.target.value)}
                    className="w-full bg-[#FAF8FF] border border-purple-200 rounded-xl px-3 py-2 font-semibold"
                  >
                    <option>Sick / Clinic Visit</option>
                    <option>Late Drop-Off (After 08:30 AM)</option>
                    <option>Family Travel</option>
                  </select>
                  <input
                    type="text"
                    value={absenceNote}
                    onChange={(e) => setAbsenceNote(e.target.value)}
                    placeholder="Additional note for teacher..."
                    className="w-full bg-[#FAF8FF] border border-purple-200 rounded-xl px-3 py-2"
                  />
                  <button
                    type="submit"
                    className="w-full bg-[#1524E1] text-white py-2.5 rounded-xl font-bold"
                  >
                    Send Notice to {activeHouse.teacher}
                  </button>
                </form>
              </div>
            </div>
          )}

          {selectedActivityModal && (
            <div className="absolute inset-0 bg-black/50 backdrop-blur-xs z-30 flex items-end p-3">
              <div className="bg-white w-full rounded-3xl p-4 shadow-2xl space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-extrabold text-stone-900 text-sm">
                    {selectedActivityModal.title}
                  </h3>
                  <button
                    onClick={() => setSelectedActivityModal(null)}
                    className="p-1.5 rounded-full bg-stone-100 text-stone-600"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-xs text-stone-600 leading-relaxed">
                  {selectedActivityModal.description}
                </p>
                <div className="bg-purple-50 p-3 rounded-2xl text-xs space-y-1">
                  <p>
                    <strong>Learner:</strong> {activeChild.name} ({activeHouse.name})
                  </p>
                  <p>
                    <strong>Date & Venue:</strong> {selectedActivityModal.date} •{' '}
                    {selectedActivityModal.location}
                  </p>
                  <p>
                    <strong>Fee:</strong>{' '}
                    {selectedActivityModal.feeMWK > 0
                      ? `MWK ${selectedActivityModal.feeMWK.toLocaleString()}`
                      : 'Free / Included'}
                  </p>
                </div>
                <button
                  onClick={() => handleConfirmActivityAction(selectedActivityModal)}
                  className="w-full bg-[#5C00DF] text-white py-3 rounded-xl text-xs font-bold"
                >
                  Sign Permission Slip ({activeGuardianName})
                </button>
              </div>
            </div>
          )}

          {showAdmissionsModal && (
            <div className="absolute inset-0 bg-black/50 backdrop-blur-xs z-30 flex items-end p-3">
              <div className="bg-white w-full rounded-3xl p-4 shadow-2xl space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-extrabold text-stone-900 text-sm">
                      Sekani Admissions & Visit Booking
                    </h3>
                    <p className="text-[11px] text-stone-500">
                      Area 3/028, Glyn Jones Rd., Lilongwe
                    </p>
                  </div>
                  <button
                    onClick={() => setShowAdmissionsModal(false)}
                    className="p-1.5 rounded-full bg-stone-100 text-stone-600"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setShowAdmissionsModal(false);
                    setAdmissionChildName('');
                    setAdmissionParentPhone('');
                    triggerToast(
                      'Enquiry received! Admissions will call you from 0999 099 910.'
                    );
                  }}
                  className="space-y-2 text-xs"
                >
                  <input
                    type="text"
                    required
                    value={admissionChildName}
                    onChange={(e) => setAdmissionChildName(e.target.value)}
                    placeholder="Child's Full Name & Age"
                    className="w-full bg-[#FAF8FF] border border-purple-200 rounded-xl px-3 py-2"
                  />
                  <input
                    type="tel"
                    required
                    value={admissionParentPhone}
                    onChange={(e) => setAdmissionParentPhone(e.target.value)}
                    placeholder="Parent Phone (e.g. 0999... / 0885...)"
                    className="w-full bg-[#FAF8FF] border border-purple-200 rounded-xl px-3 py-2"
                  />
                  <select
                    value={admissionHouse}
                    onChange={(e) => setAdmissionHouse(e.target.value)}
                    className="w-full bg-[#FAF8FF] border border-purple-200 rounded-xl px-3 py-2 font-semibold"
                  >
                    <option>Daisies House (9m–2y)</option>
                    <option>Dandelions House (2–3y)</option>
                    <option>Dianthus House (3–4y)</option>
                    <option>Daffodils House (4–5y)</option>
                  </select>
                  <button
                    type="submit"
                    className="w-full bg-[#C40911] text-white py-2.5 rounded-xl font-bold"
                  >
                    Submit Application / Book Tour
                  </button>
                </form>
              </div>
            </div>
          )}

          {showSchoolInfoDrawer && (
            <div className="absolute inset-0 bg-black/50 backdrop-blur-xs z-30 flex items-end p-3">
              <div className="bg-white w-full rounded-3xl p-4 shadow-2xl space-y-3 h-[84%] flex flex-col">
                <div className="flex items-center justify-between border-b border-purple-100 pb-2">
                  <div>
                    <h3 className="font-extrabold text-stone-900 text-sm">
                      Sekani Kindergarten Portal
                    </h3>
                    <p className="text-[10px] text-stone-500">
                      @sekaniofficial_ (X) • Sekanikindergarten (FB)
                    </p>
                  </div>
                  <button
                    onClick={() => setShowSchoolInfoDrawer(false)}
                    className="p-1.5 rounded-full bg-stone-100 text-stone-600"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex gap-1 overflow-x-auto pb-1 shrink-0">
                  {[
                    { id: 'about', label: 'Vision & Values' },
                    { id: 'curriculum', label: 'Curriculum' },
                    { id: 'staff', label: 'Staff' },
                    { id: 'dates', label: 'Dates' },
                    { id: 'policies', label: 'Policies' },
                  ].map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setSchoolInfoTab(t.id)}
                      className={`px-2.5 py-1 rounded-xl text-[10px] font-bold shrink-0 ${
                        schoolInfoTab === t.id
                          ? 'bg-[#5C00DF] text-white'
                          : 'bg-purple-50 text-stone-700'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>

                <div className="flex-1 overflow-y-auto space-y-2.5 text-xs">
                  {schoolInfoTab === 'about' && (
                    <>
                      <div className="p-3 rounded-2xl bg-purple-50 border border-purple-200 space-y-1">
                        <p className="font-extrabold text-[#5C00DF]">Our Vision</p>
                        <p className="text-stone-700">
                          ‘To be a beacon of excellence in child education’
                        </p>
                      </div>
                      <div className="p-3 rounded-2xl bg-[#FAF8FF] border border-purple-100 space-y-1">
                        <p className="font-extrabold text-stone-900">Our Mission</p>
                        <p className="text-stone-600 leading-relaxed">
                          To create a happy, inclusive, high quality and enjoyable atmosphere where learning is fun, success is celebrated, and children build a memory bank of exciting experiences.
                        </p>
                      </div>
                      <div className="p-3 rounded-2xl bg-[#FAF8FF] border border-purple-100 space-y-1">
                        <p className="font-extrabold text-[#C40911]">Child & School Values</p>
                        <p className="text-stone-600">
                          <strong>The Child:</strong> Kindness, Curiosity, Sharing, Respect, Gratitude, Independence, Resilience.
                        </p>
                        <p className="text-stone-600">
                          <strong>The School:</strong> Honesty, Inclusiveness, Equitable, Integrity.
                        </p>
                      </div>
                    </>
                  )}

                  {schoolInfoTab === 'curriculum' && (
                    <>
                      <div className="p-3 rounded-2xl bg-[#FAF8FF] border border-purple-100 space-y-1">
                        <p className="font-extrabold text-[#5C00DF]">Cambridge Early Years (Main)</p>
                        <p className="text-stone-600 leading-relaxed">
                          Play-based holistic framework focusing on Communication, Language & Literacy; Creative Expression; Mathematics; Personal, Social & Emotional Development; Physical Development; and Understanding the World.
                        </p>
                      </div>
                      <div className="p-3 rounded-2xl bg-[#FAF8FF] border border-purple-100 space-y-1">
                        <p className="font-extrabold text-[#1524E1]">The Montessori Method</p>
                        <p className="text-stone-600 leading-relaxed">
                          Fosters independence and personal development through uninterrupted work cycles, hands-on sensorial materials, and practical life skills.
                        </p>
                      </div>
                      <div className="p-3 rounded-2xl bg-purple-50 border border-purple-200 space-y-1">
                        <p className="font-extrabold text-stone-900">
                          Facilities & Co-Curriculars
                        </p>
                        <p className="text-stone-700">
                          Zoology Corner, Gardening Corner, Playground, Computer Lab, Science Lab, Library, STEM, Phonics, Music, Cookery & Sports.
                        </p>
                      </div>
                    </>
                  )}

                  {schoolInfoTab === 'staff' && (
                    <div className="space-y-2">
                      {staffMembers.map((st) => (
                        <div
                          key={st.id}
                          className="p-3 rounded-2xl bg-[#FAF8FF] border border-purple-100 flex items-start gap-2.5"
                        >
                          {st.photoUrl ? (
                            <img
                              src={st.photoUrl}
                              alt={st.name}
                              className="w-11 h-11 rounded-xl object-cover shrink-0"
                            />
                          ) : (
                            <div className="w-11 h-11 rounded-xl bg-purple-100 text-[#5C00DF] font-extrabold flex items-center justify-center shrink-0">
                              {st.name.slice(0, 2).toUpperCase()}
                            </div>
                          )}
                          <div>
                            <p className="font-extrabold text-stone-900">{st.name}</p>
                            <p className="text-[10px] font-bold text-[#5C00DF]">{st.role}</p>
                            <p className="text-[10px] text-stone-500 mt-0.5">{st.qualification}</p>
                            <p className="text-[11px] text-stone-600 mt-1">{st.bio}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {schoolInfoTab === 'dates' && (
                    <div className="space-y-2">
                      {TERM_CALENDAR.map((ev, i) => (
                        <div
                          key={i}
                          className="p-3 rounded-2xl bg-[#FAF8FF] border border-purple-100"
                        >
                          <p className="font-extrabold text-stone-900">{ev.term}</p>
                          <p className="text-[11px] font-bold text-[#1524E1]">{ev.date}</p>
                          <p className="text-[11px] text-stone-600">{ev.detail}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {schoolInfoTab === 'policies' && (
                    <div className="space-y-1.5">
                      {[
                        'Health and Safety Policy',
                        'Child Safeguarding Policy',
                        'Attendance & Gate Pickup Policy',
                        'Admissions Policy',
                        'Schedule of Fees Policy',
                        'Uniform Policy',
                        'Homework & Early Years Play Policy',
                      ].map((pol) => (
                        <div
                          key={pol}
                          className="p-2.5 rounded-xl bg-[#FAF8FF] border border-purple-100 flex items-center justify-between"
                        >
                          <span className="font-semibold text-stone-800">{pol}</span>
                          <span className="text-[10px] font-bold text-[#5C00DF]">Active 2026</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {showAdModal && (
            <div className="absolute inset-0 bg-black/55 backdrop-blur-xs z-40 flex items-end p-3">
              <div className="bg-white w-full rounded-3xl p-4 shadow-2xl space-y-2.5 max-h-[90%] flex flex-col">
                <div className="flex items-center justify-between border-b border-purple-100 pb-2">
                  <div>
                    <h3 className="font-extrabold text-stone-900 text-sm">
                      Advertise Your Business
                    </h3>
                    <p className="text-[10px] text-stone-500">
                      Pay ad subscription via Airtel Money or TNM Mpamba
                    </p>
                  </div>
                  <button
                    onClick={() => setShowAdModal(false)}
                    className="p-1.5 rounded-full bg-stone-100 text-stone-600"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <form
                  onSubmit={handleSubmitMarketplaceAd}
                  className="space-y-2 overflow-y-auto text-xs pr-0.5"
                >
                  <input
                    type="text"
                    required
                    value={adBizName}
                    onChange={(e) => setAdBizName(e.target.value)}
                    placeholder="Business Name"
                    className="w-full bg-[#FAF8FF] border border-purple-200 rounded-xl px-3 py-2"
                  />
                  <div className="grid grid-cols-2 gap-1.5">
                    <select
                      value={adCategory}
                      onChange={(e) => setAdCategory(e.target.value)}
                      className="bg-[#FAF8FF] border border-purple-200 rounded-xl px-2 py-2 font-semibold text-[11px]"
                    >
                      {MARKETPLACE_CATEGORIES.filter((c) => c !== 'All').map((c) => (
                        <option key={c}>{c}</option>
                      ))}
                    </select>
                    <input
                      type="tel"
                      required
                      value={adPhone}
                      onChange={(e) => setAdPhone(e.target.value)}
                      placeholder="WhatsApp / Phone"
                      className="bg-[#FAF8FF] border border-purple-200 rounded-xl px-3 py-2"
                    />
                  </div>
                  <textarea
                    required
                    rows={2}
                    value={adDesc}
                    onChange={(e) => setAdDesc(e.target.value)}
                    placeholder="Short description of your products or services..."
                    className="w-full bg-[#FAF8FF] border border-purple-200 rounded-xl px-3 py-2"
                  />

                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      onClick={() => setAdPlan('Standard')}
                      className={`p-2 rounded-xl border text-left ${
                        adPlan === 'Standard'
                          ? 'bg-purple-50 border-[#5C00DF] text-[#5C00DF]'
                          : 'border-stone-200 text-stone-700'
                      }`}
                    >
                      <p className="font-extrabold text-[11px]">Standard</p>
                      <p className="text-[10px]">MWK 15,000/mo • 3 items</p>
                    </button>
                    <button
                      type="button"
                      onClick={() => setAdPlan('Featured')}
                      className={`p-2 rounded-xl border text-left ${
                        adPlan === 'Featured'
                          ? 'bg-purple-50 border-[#5C00DF] text-[#5C00DF]'
                          : 'border-stone-200 text-stone-700'
                      }`}
                    >
                      <p className="font-extrabold text-[11px]">Featured Partner</p>
                      <p className="text-[10px]">MWK 30,000/mo • 8 items</p>
                    </button>
                  </div>

                  <div className="flex items-center justify-between bg-[#FAF8FF] border border-purple-200 rounded-xl px-3 py-2">
                    <span className="text-[11px] font-bold text-stone-700">
                      Extra Products (+MWK 5,000/mo each)
                    </span>
                    <input
                      type="number"
                      min="0"
                      max="20"
                      value={adExtraItems}
                      onChange={(e) => setAdExtraItems(e.target.value)}
                      className="w-14 bg-white border border-purple-200 rounded-lg px-2 py-1 text-center font-bold"
                    />
                  </div>

                  <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-2.5 space-y-1.5">
                    <p className="text-[10px] font-extrabold text-emerald-900 uppercase">
                      Ad Payment Only • Airtel Money / TNM Mpamba
                    </p>
                    <div className="grid grid-cols-2 gap-1.5">
                      {['Airtel Money', 'TNM Mpamba'].map((ch) => (
                        <button
                          key={ch}
                          type="button"
                          onClick={() => setAdPayMethod(ch)}
                          className={`py-1.5 rounded-lg text-[10px] font-bold border ${
                            adPayMethod === ch
                              ? 'bg-emerald-700 text-white border-emerald-700'
                              : 'bg-white text-stone-700 border-emerald-200'
                          }`}
                        >
                          {ch}
                        </button>
                      ))}
                    </div>
                    <input
                      type="text"
                      value={adPayRef}
                      onChange={(e) => setAdPayRef(e.target.value)}
                      placeholder="Transaction Ref / SMS ID (optional)"
                      className="w-full bg-white border border-emerald-200 rounded-lg px-2.5 py-1.5 text-[11px]"
                    />
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <label className="inline-flex items-center gap-1.5 bg-purple-50 hover:bg-purple-100 text-[#5C00DF] px-3 py-1.5 rounded-xl text-[10px] font-bold cursor-pointer">
                      <Camera className="w-3.5 h-3.5" />
                      <span>{adPhotoUrl ? 'Change Photo' : 'Add Business Photo'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleAdPhotoUpload}
                        className="hidden"
                      />
                    </label>
                    <span className="text-xs font-black text-[#5C00DF]">
                      Total: MWK{' '}
                      {(
                        (adPlan === 'Featured' ? 30000 : 15000) +
                        Math.max(0, parseInt(adExtraItems, 10) || 0) * 5000
                      ).toLocaleString()}
                      /mo
                    </span>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#5C00DF] hover:bg-[#4A00B5] text-white py-2.5 rounded-xl font-bold shadow-xs"
                  >
                    Submit Ad for Director Approval
                  </button>
                </form>
              </div>
            </div>
          )}

          {authModalRole && (
            <div className="absolute inset-0 bg-black/60 backdrop-blur-xs z-40 flex items-center justify-center p-4">
              <div className="bg-white w-full rounded-3xl p-5 shadow-2xl space-y-3.5 border border-purple-200">
                <div className="flex items-center justify-between border-b border-purple-100 pb-2.5">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-purple-100 text-[#5C00DF] flex items-center justify-center">
                      <KeyRound className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase text-[#5C00DF]">
                        Sekani Security Gate
                      </span>
                      <h3 className="font-extrabold text-stone-900 text-sm">
                        {authModalRole === 'parent'
                          ? 'Parent Guardian Sign-In'
                          : authModalRole === 'teacher'
                          ? 'Teacher Classroom PIN'
                          : authModalRole === 'finance'
                          ? 'Finance & Bursar PIN'
                          : 'Director Admin PIN'}
                      </h3>
                    </div>
                  </div>
                  <button
                    onClick={() => setAuthModalRole(null)}
                    className="p-1.5 rounded-full bg-stone-100 text-stone-600"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <form onSubmit={handleVerifyRoleAuth} className="space-y-3 text-xs">
                  <div>
                    <label className="text-[10px] font-bold uppercase text-stone-500 block mb-1">
                      {authModalRole === 'parent'
                        ? 'Registered Guardian Phone Number'
                        : 'Enter School PIN'}
                    </label>
                    <div className="relative">
                      <input
                        type={
                          authModalRole === 'parent'
                            ? 'tel'
                            : showAuthInput
                            ? 'text'
                            : 'password'
                        }
                        maxLength={authModalRole === 'parent' ? 15 : 12}
                        required
                        disabled={lockoutSeconds > 0}
                        value={authInput}
                        onChange={(e) => setAuthInput(e.target.value)}
                        placeholder={
                          authModalRole === 'parent' ? 'e.g. 0999 412 880' : '••••'
                        }
                        className="w-full bg-[#FAF8FF] border border-purple-200 rounded-xl px-3 py-2.5 pr-10 text-sm font-bold tracking-widest focus:outline-none focus:border-[#5C00DF] disabled:opacity-60"
                      />
                      {authModalRole !== 'parent' && (
                        <button
                          type="button"
                          onClick={() => setShowAuthInput((prev) => !prev)}
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-500 hover:text-[#5C00DF] p-1"
                          aria-label={showAuthInput ? 'Hide PIN' : 'Show PIN'}
                        >
                          {showAuthInput ? (
                            <EyeOff className="w-4 h-4" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                        </button>
                      )}
                    </div>

                    {authModalRole === 'parent' && (
                      <div className="mt-2.5">
                        <label className="text-[10px] font-bold uppercase text-stone-500 block mb-1">
                          Private 4-Digit Parent PIN
                        </label>
                        <div className="relative">
                          <input
                            type={showAuthInput ? 'text' : 'password'}
                            maxLength={4}
                            required={!isDirectorPhoneLogin(authInput)}
                            disabled={lockoutSeconds > 0}
                            value={authPinInput}
                            onChange={(e) => setAuthPinInput(e.target.value)}
                            placeholder="••••"
                            className="w-full bg-[#FAF8FF] border border-purple-200 rounded-xl px-3 py-2.5 pr-10 text-sm font-bold tracking-widest focus:outline-none focus:border-[#5C00DF] disabled:opacity-60"
                          />
                          <button
                            type="button"
                            onClick={() => setShowAuthInput((prev) => !prev)}
                            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-500 hover:text-[#5C00DF] p-1"
                            aria-label={showAuthInput ? 'Hide PIN' : 'Show PIN'}
                          >
                            {showAuthInput ? (
                              <EyeOff className="w-4 h-4" />
                            ) : (
                              <Eye className="w-4 h-4" />
                            )}
                          </button>
                        </div>
                      </div>
                    )}

                    <p className="text-[10px] text-stone-500 mt-1">
                      {authModalRole === 'parent' &&
                        'Enter your phone number and the private 4-digit PIN sent to you via WhatsApp.'}
                      {authModalRole === 'teacher' &&
                        'Enter your personal Staff PIN sent via WhatsApp. Contact Administration if locked.'}
                      {authModalRole === 'finance' &&
                        'Authorized Finance Officer & Bursar access only.'}
                      {authModalRole === 'admin' &&
                        'Restricted to Sekani Kindergarten Director & Office.'}
                    </p>
                  </div>

                  {authError && (
                    <p className="text-[11px] font-bold text-[#C40911] bg-red-50 px-3 py-1.5 rounded-xl">
                      {authError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={lockoutSeconds > 0}
                    className="w-full bg-[#5C00DF] hover:bg-[#4A00B5] disabled:bg-stone-400 text-white py-2.5 rounded-xl font-bold shadow-sm transition"
                  >
                    {lockoutSeconds > 0
                      ? `Locked (${lockoutSeconds}s)`
                      : 'Unlock Portal'}
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

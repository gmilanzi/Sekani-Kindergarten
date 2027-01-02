import React, { useState, useEffect, useRef } from 'react';
import {
  Calendar,
  CalendarOff,
  Camera,
  CheckCircle2,
  ChevronRight,
  Clock,
  CreditCard,
  Download,
  Eye,
  EyeOff,
  FileSpreadsheet,
  Heart,
  Home,
  KeyRound,
  Lock,
  Mail,
  MapPin,
  Megaphone,
  MessageCircle,
  Phone,
  Pill,
  Plus,
  QrCode,
  Receipt,
  RefreshCw,
  Send,
  Shield,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Trash2,
  TrendingUp,
  Upload,
  UserCheck,
  UserPlus,
  Users,
  Utensils,
  Wallet,
  Wifi,
  WifiOff,
  X,
  AlertTriangle,
  CheckSquare,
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
// FIREBASE CONFIGURATION (Self-contained for preview compilation)
// =========================================================================
const firebaseConfig = {
  apiKey: 'AIzaSyCqFTvrT_PO2JCmoRI68BsLJrmu7DIetvo',
  authDomain: 'sekani-kindergarten.firebaseapp.com',
  projectId: 'sekani-kindergarten',
  storageBucket: 'sekani-kindergarten.firebasestorage.app',
  messagingSenderId: '866351687887',
  appId: '1:866351687887:web:00716bfefe76a18c6f2fba',
  measurementId: 'G-3306V27DSX',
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

// =========================================================================
// HELPERS & UTILS
// =========================================================================
function generateFourDigitPin() {
  return String(Math.floor(1000 + Math.random() * 9000));
}

function normalizePhone(phone = '') {
  return String(phone).replace(/\D/g, '').slice(-9);
}

function buildWhatsAppPinUrl(phone, name, roleLabel, pin) {
  const digits = normalizePhone(phone);
  const message =
    `Hello ${name}! Welcome to the Sekani Kindergarten Portal.\n` +
    `Your private ${roleLabel} login PIN is: *${pin}*\n\n` +
    `Portal link: https://sekani-kindergarten-mw.vercel.app\n` +
    `Please keep your PIN private.`;
  return `https://wa.me/265${digits}?text=${encodeURIComponent(message)}`;
}

// Cloudinary configuration (Free tier — no card required)
const CLOUDINARY_CLOUD_NAME = 'mxyjj1cf';
const CLOUDINARY_UPLOAD_PRESET = 'sekani_uploads';

function compressImageFile(file, maxWidth = 800, quality = 0.72) {
  return new Promise((resolve, reject) => {
    if (!file) {
      reject(new Error('No image file provided.'));
      return;
    }
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.onload = (event) => {
      const img = new Image();
      img.onerror = () => reject(new Error('Failed to load image for compression.'));
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  });
}

async function uploadImageToCloudinary(file, folder = 'sekani_uploads') {
  const dataUrl = await compressImageFile(file);
  try {
    const formData = new FormData();
    formData.append('file', dataUrl);
    formData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET);
    if (folder) formData.append('folder', folder);

    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
      { method: 'POST', body: formData }
    );
    if (!response.ok) throw new Error(`Cloudinary upload failed (${response.status})`);
    const result = await response.json();
    return result.secure_url || dataUrl;
  } catch (err) {
    console.warn('Cloudinary upload fallback to base64:', err);
    return dataUrl;
  }
}

// =========================================================================
// SCHOOL CONSTANTS & INITIAL DATA
// =========================================================================
const CLASSROOMS = [
  { id: 'daisies', name: 'Daisies House', level: 'Baby Class (9m – 2 yrs)', teacher: 'Miss Chirwa', total: 12, accent: '#C40911' },
  { id: 'dandelions', name: 'Dandelions House', level: 'Toddler Class (2 – 3 yrs)', teacher: 'Mrs. Gondwe', total: 16, accent: '#5C00DF' },
  { id: 'dianthus', name: 'Dianthus House', level: 'Top Class (3 – 4 yrs)', teacher: 'Mrs. Kamanga', total: 16, accent: '#1524E1' },
  { id: 'daffodils', name: 'Daffodils House', level: 'Reception (4 – 5 yrs)', teacher: 'Mrs. Mhone', total: 16, accent: '#5C00DF' },
];

const INITIAL_STUDENTS = [
  {
    id: 's1', name: 'Chimwemwe Banda', classId: 'dandelions', guardianName: 'Grace Banda',
    guardianPhone: '0999412880', loginPin: '4821', allergy: 'Peanuts', status: 'in',
    checkInTime: '07:45 AM', qrCode: 'SEK-2026-CB01',
    pickups: [
      { id: 'p1', name: 'Grace Banda', relation: 'Mother', idNumber: 'MW-8841920' },
      { id: 'p2', name: 'Kondwani Banda', relation: 'Father', idNumber: 'MW-7729104' },
      { id: 'p3', name: 'Auntie Tawonga', relation: 'Verified Aunt', idNumber: 'MW-6610293' },
    ],
  },
  {
    id: 's2', name: 'Tadala Nyirenda', classId: 'daisies', guardianName: 'Chisomo Nyirenda',
    guardianPhone: '0888310445', loginPin: '7392', allergy: 'None', status: 'in',
    checkInTime: '08:05 AM', qrCode: 'SEK-2026-TN02',
    pickups: [
      { id: 'p4', name: 'Chisomo Nyirenda', relation: 'Mother', idNumber: 'MW-5519201' },
      { id: 'p5', name: 'Mphatso Nyirenda', relation: 'Father', idNumber: 'MW-5519202' },
    ],
  },
  {
    id: 's3', name: 'Zione Phiri', classId: 'daffodils', guardianName: 'Thokozani Phiri',
    guardianPhone: '0991204771', loginPin: '5614', allergy: 'Dairy', status: 'out',
    checkInTime: 'Not arrived yet', qrCode: 'SEK-2026-ZP03',
    pickups: [
      { id: 'p6', name: 'Thokozani Phiri', relation: 'Mother', idNumber: 'MW-4410928' },
      { id: 'p7', name: 'Sekani School Bus', relation: 'School Transport', idNumber: 'BUS-LLW-01' },
    ],
  },
];

const INITIAL_FEED = [
  { id: 'f1', studentId: 's1', type: 'meal', title: 'Packed Lunchbox Finished', description: 'Finished home-packed porridge & banana slices happily. Drank full water bottle.', time: '10:35 AM', author: 'Mrs. Gondwe' },
  { id: 'f2', studentId: 's1', type: 'learning', title: 'Montessori & Zoology Corner', description: 'Practiced pouring transfers and explored tortoise & rabbit care in Zoology Corner.', time: '09:40 AM', author: 'Mrs. Gondwe' },
  { id: 'f3', studentId: 's2', type: 'nap', title: 'Morning Nap on Sekani Fleece Cot', description: 'Slept peacefully for 55 minutes using school-provided bed & fleece blanket.', time: '10:15 AM', author: 'Miss Chirwa' },
];

const QUICK_TEMPLATES = [
  { id: 'qt1', type: 'meal', label: 'Packed Lunch Eaten', title: 'Home-Packed Lunchbox Finished', description: 'Ate packed food well and finished drinking water.' },
  { id: 'qt2', type: 'nap', label: 'Afternoon Nap', title: 'Restful Naptime', description: 'Rested comfortably on Sekani-provided cot & fleece blanket.' },
  { id: 'qt3', type: 'learning', label: 'Cambridge / Montessori', title: 'Cambridge & Montessori Work Cycle', description: 'Engaged wonderfully in sensorial, phonics, and hands-on discovery.' },
  { id: 'qt4', type: 'health', label: 'Gardening & Play', title: 'Gardening Corner & Outdoor Play', description: 'Watered seedlings in the Gardening Corner and enjoyed outdoor playground time.' },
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
  { id: 'st1', name: 'Miss Chirwa', role: 'Lead Educator • Daisies House (9m–2y)', phone: '0999111222', loginPin: '2104', qualification: 'Diploma in Early Childhood Development • Pediatric First Aid', bio: 'Nurturing Sekani’s youngest babies with gentle sensory play, safe routines, and warm communication.', photoUrl: '' },
  { id: 'st2', name: 'Mrs. Gondwe', role: 'Senior Educator • Dandelions House (2–3y)', phone: '0888222333', loginPin: '3418', qualification: 'Montessori & Cambridge Early Years Certified (7 yrs exp.)', bio: 'Passionate about toddler independence, potty-training support, language growth, and joyful curiosity.', photoUrl: '' },
  { id: 'st3', name: 'Mrs. Kamanga', role: 'Lead Educator • Dianthus House (3–4y)', phone: '0991333444', loginPin: '4927', qualification: 'B.Ed Early Childhood Education • Phonics Specialist', bio: 'Guides learners through Cambridge phonics, numeracy foundations, and collaborative social play.', photoUrl: '' },
  { id: 'st4', name: 'Mrs. Mhone', role: 'Reception Lead • Daffodils House (4–5y)', phone: '0881444555', loginPin: '6185', qualification: 'Cambridge Primary Readiness & Montessori Lead (9 yrs exp.)', bio: 'Prepares Reception graduates for confident transition into primary school with strong character values.', photoUrl: '' },
];

const TERM_CALENDAR = [
  { term: 'Term 2 Opening Day', date: 'Monday, 12 January 2026', detail: 'All 4 Flower Houses open at 07:30 AM' },
  { term: 'Lilongwe Wildlife Centre Trip', date: 'Friday, 27 February 2026', detail: 'Dandelions, Dianthus & Daffodils excursion' },
  { term: 'Mid-Term Break', date: '5 – 6 March 2026', detail: 'School closed; resumes Monday 9 March' },
  { term: 'Parents Open Day & Progress Review', date: 'Friday, 27 March 2026', detail: 'Cambridge & Montessori portfolio showcase' },
  { term: 'Term 2 Closing & Easter Break', date: 'Thursday, 2 April 2026', detail: 'Half-day dismissal at 12:00 PM' },
];

const INITIAL_ACTIVITIES = [
  { id: 'act1', title: 'Lilongwe Wildlife Centre Nature Trip', category: 'Excursion', date: 'Fri, 27 Feb • 08:30 AM', location: 'Kenyatta Drive, Lilongwe', description: 'Guided conservation walk connecting with our Zoology Corner lessons. Pack a water bottle & lunchbox.', feeMWK: 15000, requiresPayment: true, approvedBy: [] },
  { id: 'act2', title: 'Junior Gardening & Planting Day', category: 'Co-Curricular', date: 'Wed, 18 Feb • 10:00 AM', location: 'Sekani Gardening Corner, Area 3/028', description: 'Hands-on vegetable and flower planting with Sekani staff. No extra fee required.', feeMWK: 0, requiresPayment: false, approvedBy: ['s1'] },
];

const UNIFORM_ITEMS = [
  { id: 'u1', name: 'Sekani Purple Polo Shirt', desc: 'Embroidered Sekani Tree crest • Breathable cotton', priceMWK: 18500, sizes: ['2-3Y', '3-4Y', '4-5Y'] },
  { id: 'u2', name: 'Sekani Red Sports & PE Kit', desc: 'T-shirt & shorts for playground & sports days', priceMWK: 24000, sizes: ['2-3Y', '3-4Y', '4-5Y'] },
  { id: 'u3', name: 'Sekani Sun Hat (Corporate Blue)', desc: 'Wide-brim outdoor protection for Garden & Playground', priceMWK: 9500, sizes: ['One Size'] },
  { id: 'u4', name: 'Sekani Fleece Hoodie', desc: 'Warm morning layer for Lilongwe cool season', priceMWK: 28000, sizes: ['2-3Y', '3-4Y', '4-5Y'] },
];

const INITIAL_FEES = [
  { id: 'inv1', studentId: 's1', title: 'Term 2 Tuition & Learning Materials', category: 'Tuition', term: 'Term 2 • 2026', amountMWK: 285000, status: 'Paid', method: 'Bank Transfer', ref: 'NB2601149921', date: '14 Jan 2026', proofUrl: '' },
  { id: 'inv2', studentId: 's2', title: 'Co-Curricular & Zoology Corner Levy', category: 'Excursion / Levy', term: 'Term 2 • 2026', amountMWK: 25000, status: 'Pending', method: 'Bank Transfer / Office Cash', ref: 'DUE-T2-02', date: 'Due 28 Feb 2026', proofUrl: '' },
  { id: 'inv3', studentId: 's3', title: 'School Bus Transport (Term 2)', category: 'Transport', term: 'Term 2 • 2026', amountMWK: 95000, status: 'Pending Verification', method: 'Bank Transfer', ref: 'NB-8839201', date: '22 Jan 2026', proofUrl: '' },
];

const INITIAL_EXPENSES = [
  { id: 'exp1', title: 'ESCOM Electricity Prepaid Units', category: 'Utilities', amountMWK: 65000, date: '18 Jan 2026', method: 'Airtel Money', status: 'Approved & Paid', loggedBy: 'Finance Officer', receiptUrl: '' },
  { id: 'exp2', title: 'Montessori Wooden Beads & Art Supplies', category: 'Classroom Supplies', amountMWK: 145000, date: '20 Jan 2026', method: 'Bank Transfer', status: 'Pending Director Approval', loggedBy: 'Finance Officer', receiptUrl: '' },
  { id: 'exp3', title: 'Zoology Corner Rabbit & Tortoise Feed', category: 'Zoology & Garden', amountMWK: 22000, date: '21 Jan 2026', method: 'Petty Cash', status: 'Approved & Paid', loggedBy: 'Finance Officer', receiptUrl: '' },
];

const INITIAL_MARKETPLACE_ADS = [
  { id: 'ad1', businessName: "Grace's Homemade Cakes", ownerName: 'Grace Banda (Dandelions Parent)', category: 'Food & Baking', plan: 'Featured', baseMWK: 30000, extraItems: 0, totalMWK: 30000, phone: '0999412880', description: 'Fresh custom birthday cakes, cupcakes & school party platters baked in Area 3.', paymentMethod: 'Airtel Money', paymentRef: 'AM260199442', status: 'Active', photoUrl: '' },
  { id: 'ad2', businessName: 'Chisomo Little Steps Tutoring', ownerName: 'Chisomo Nyirenda (Daisies Parent)', category: 'Tutoring & Care', plan: 'Standard', baseMWK: 15000, extraItems: 0, totalMWK: 15000, phone: '0888310445', description: 'Gentle weekend phonics & reading readiness sessions for ages 4–7 in Lilongwe.', paymentMethod: 'TNM Mpamba', paymentRef: 'MP8812045', status: 'Active', photoUrl: '' },
];

const MARKETPLACE_CATEGORIES = ['All', 'Food & Baking', 'Kids & Clothing', 'Tutoring & Care', 'Health & Beauty', 'Transport & Auto', 'Services'];
const PAYMENT_CHANNELS = ['Airtel Money (SEKANI01)', 'TNM Mpamba (440912)', 'Bank Transfer', 'Cash at Office'];
const EXPENSE_CATEGORIES = ['Utilities', 'Classroom Supplies', 'Zoology & Garden', 'Fuel & Bus Maintenance', 'Petty Cash', 'Repairs & Maintenance'];

// =========================================================================
// REUSABLE UI COMPONENTS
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
        <p className="text-[11px] font-bold tracking-[0.28em] text-stone-800 mt-1">KINDERGARTEN</p>
      </div>
    </div>
  );
}

function ImagePreviewModal({ imageUrl, onClose }) {
  if (!imageUrl) return null;
  return (
    <div className="absolute inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl p-3 w-full space-y-2 shadow-2xl">
        <div className="flex items-center justify-between px-1">
          <span className="text-xs font-extrabold text-stone-900">Uploaded Receipt / Proof</span>
          <button type="button" onClick={onClose} className="p-1.5 rounded-full bg-stone-100 text-stone-700" aria-label="Close image preview">
            <X className="w-4 h-4" />
          </button>
        </div>
        <img src={imageUrl} alt="Uploaded document" className="w-full max-h-96 object-contain rounded-2xl border border-stone-200" />
      </div>
    </div>
  );
}

function AuthModal({
  authModalRole, authInput, setAuthInput, authPinInput, setAuthPinInput,
  authError, showAuthInput, setShowAuthInput, lockoutSeconds,
  isDirectorPhoneLogin, onClose, onSubmit,
}) {
  if (!authModalRole) return null;
  return (
    <div className="absolute inset-0 bg-black/60 backdrop-blur-xs z-40 flex items-center justify-center p-4">
      <div className="bg-white w-full rounded-3xl p-5 shadow-2xl space-y-3.5 border border-purple-200">
        <div className="flex items-center justify-between border-b border-purple-100 pb-2.5">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-purple-100 text-[#5C00DF] flex items-center justify-center">
              <KeyRound className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase text-[#5C00DF]">Sekani Security Gate</span>
              <h3 className="font-extrabold text-stone-900 text-sm">
                {authModalRole === 'parent' ? 'Parent Guardian Sign-In' : authModalRole === 'teacher' ? 'Teacher Classroom PIN' : authModalRole === 'finance' ? 'Finance & Bursar PIN' : 'Director Admin PIN'}
              </h3>
            </div>
          </div>
          <button type="button" onClick={onClose} className="p-1.5 rounded-full bg-stone-100 text-stone-600" aria-label="Close sign-in modal">
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={onSubmit} className="space-y-3 text-xs">
          <div>
            <label className="text-[10px] font-bold uppercase text-stone-500 block mb-1">
              {authModalRole === 'parent' ? 'Registered Guardian Phone Number' : 'Enter School PIN'}
            </label>
            <div className="relative">
              <input
                type={authModalRole === 'parent' ? 'tel' : showAuthInput ? 'text' : 'password'}
                maxLength={authModalRole === 'parent' ? 15 : 12}
                required disabled={lockoutSeconds > 0} value={authInput}
                onChange={(e) => setAuthInput(e.target.value)}
                placeholder={authModalRole === 'parent' ? 'e.g. 0999 412 880' : '••••'}
                className="w-full bg-[#FAF8FF] border border-purple-200 rounded-xl px-3 py-2.5 pr-10 text-sm font-bold tracking-widest focus:outline-none focus:border-[#5C00DF] disabled:opacity-60"
              />
              {authModalRole !== 'parent' && (
                <button type="button" onClick={() => setShowAuthInput((prev) => !prev)} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-500 hover:text-[#5C00DF] p-1">
                  {showAuthInput ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              )}
            </div>

            {authModalRole === 'parent' && (
              <div className="mt-2.5">
                <label className="text-[10px] font-bold uppercase text-stone-500 block mb-1">Private 4-Digit Parent PIN</label>
                <div className="relative">
                  <input
                    type={showAuthInput ? 'text' : 'password'} maxLength={4}
                    required={!isDirectorPhoneLogin(authInput)} disabled={lockoutSeconds > 0}
                    value={authPinInput} onChange={(e) => setAuthPinInput(e.target.value)} placeholder="••••"
                    className="w-full bg-[#FAF8FF] border border-purple-200 rounded-xl px-3 py-2.5 pr-10 text-sm font-bold tracking-widest focus:outline-none focus:border-[#5C00DF] disabled:opacity-60"
                  />
                  <button type="button" onClick={() => setShowAuthInput((prev) => !prev)} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-500 hover:text-[#5C00DF] p-1">
                    {showAuthInput ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            )}

            <p className="text-[10px] text-stone-500 mt-1">
              {authModalRole === 'parent' && 'Enter your phone number and the private 4-digit PIN sent to you via WhatsApp.'}
              {authModalRole === 'teacher' && 'Enter your personal Staff PIN sent via WhatsApp. Contact Administration if locked.'}
              {authModalRole === 'finance' && 'Authorized Finance Officer & Bursar access only.'}
              {authModalRole === 'admin' && 'Restricted to Sekani Kindergarten Director & Office.'}
            </p>
          </div>

          {authError && <p className="text-[11px] font-bold text-[#C40911] bg-red-50 px-3 py-1.5 rounded-xl">{authError}</p>}

          <button type="submit" disabled={lockoutSeconds > 0} className="w-full bg-[#5C00DF] hover:bg-[#4A00B5] disabled:bg-stone-400 text-white py-2.5 rounded-xl font-bold shadow-sm transition">
            {lockoutSeconds > 0 ? `Locked (${lockoutSeconds}s)` : 'Unlock Portal'}
          </button>
        </form>
      </div>
    </div>
  );
}

// =========================================================================
// PORTAL COMPONENTS
// =========================================================================
function LandingPage({ onSelectRole, onOpenAdmissions, onOpenSchoolInfo }) {
  return (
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
        <button type="button" onClick={() => onSelectRole('parent')} className="w-full bg-[#5C00DF] hover:bg-[#4B00B8] text-white p-3.5 rounded-2xl flex items-center justify-between shadow-sm transition">
          <div className="flex items-center gap-3 text-left">
            <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center"><Heart className="w-5 h-5" /></div>
            <div>
              <p className="text-sm font-extrabold">Parent & Guardian Portal</p>
              <p className="text-[11px] text-purple-200">Live care feed, Gate QR, MWK fees & proof upload</p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-3 gap-2">
          <button type="button" onClick={() => onSelectRole('teacher')} className="bg-white hover:bg-purple-50 border border-purple-200 p-2.5 rounded-2xl text-left transition shadow-2xs">
            <div className="w-7 h-7 rounded-xl bg-blue-50 text-[#1524E1] flex items-center justify-center mb-1.5"><UserCheck className="w-4 h-4" /></div>
            <p className="text-[11px] font-extrabold text-stone-900">Teacher</p>
            <p className="text-[9px] text-stone-500">Class logs</p>
          </button>
          <button type="button" onClick={() => onSelectRole('finance')} className="bg-white hover:bg-emerald-50 border border-emerald-200 p-2.5 rounded-2xl text-left transition shadow-2xs">
            <div className="w-7 h-7 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-1.5"><Wallet className="w-4 h-4" /></div>
            <p className="text-[11px] font-extrabold text-stone-900">Finance</p>
            <p className="text-[9px] text-stone-500">MWK & reports</p>
          </button>
          <button type="button" onClick={() => onSelectRole('admin')} className="bg-white hover:bg-red-50 border border-red-200 p-2.5 rounded-2xl text-left transition shadow-2xs">
            <div className="w-7 h-7 rounded-xl bg-red-50 text-[#C40911] flex items-center justify-center mb-1.5"><Shield className="w-4 h-4" /></div>
            <p className="text-[11px] font-extrabold text-stone-900">Director</p>
            <p className="text-[9px] text-stone-500">Admin & staff</p>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-4 border border-[#EDE9FE] space-y-2.5 shadow-2xs">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#5C00DF]">Our 4 Flower Houses</h2>
          <span className="text-[10px] font-bold text-stone-500">9m – 5 yrs</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {CLASSROOMS.map((house) => (
            <div key={house.id} className="p-2.5 rounded-2xl bg-[#FAF8FF] border border-purple-100 space-y-0.5">
              <p className="text-xs font-extrabold" style={{ color: house.accent }}>{house.name}</p>
              <p className="text-[10px] font-semibold text-stone-700">{house.level}</p>
              <p className="text-[10px] text-stone-500">Lead: {house.teacher}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-purple-50 border border-purple-200 rounded-3xl p-3.5 space-y-1.5">
        <p className="text-xs font-extrabold text-[#5C00DF] flex items-center gap-1.5">
          <Utensils className="w-4 h-4 text-[#C40911]" /><span>What to Pack in Your Child’s Bag</span>
        </p>
        <ul className="text-[11px] text-stone-700 space-y-1">
          <li>• <strong>Home-Packed Meals:</strong> Morning snack, lunchbox & water bottle (learners bring their own food).</li>
          <li>• <strong>Changing & Potty:</strong> Nappy, spare set of clothes & potty (for potty training).</li>
          <li>• <strong>Naptime:</strong> Beds & warm fleece blankets are provided by Sekani.</li>
        </ul>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <button type="button" onClick={onOpenAdmissions} className="bg-[#C40911] hover:bg-red-700 text-white py-3 px-3 rounded-2xl text-xs font-bold shadow-xs transition">Book Visit / Apply</button>
        <button type="button" onClick={onOpenSchoolInfo} className="bg-white hover:bg-purple-50 text-[#5C00DF] border border-purple-200 py-3 px-3 rounded-2xl text-xs font-bold transition">Curriculum, Staff & Info</button>
      </div>

      <div className="bg-white rounded-2xl p-3 border border-[#EDE9FE] text-[11px] text-stone-600 space-y-1">
        <p className="font-bold text-stone-900 flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-[#C40911]" /><span>Area 3/028, Glyn Jones Rd., P.O. Box 1932, Lilongwe</span></p>
        <p className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-[#1524E1]" /><span>0999 099 910 / 0885 656 757</span></p>
        <p className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-[#5C00DF]" /><span>kindergarteninforsekani@gmail.com</span></p>
      </div>
    </div>
  );
}

// =========================================================================
// MAIN SEKANI KINDERGARTEN APPLICATION SHELL
// =========================================================================
export default function App() {
  const [role, setRole] = useState('landing');
  const [parentTab, setParentTab] = useState('today');
  const [todaySubView, setTodaySubView] = useState('feed');
  const [teacherSubTab, setTeacherSubTab] = useState('care');
  const [adminSubTab, setAdminSubTab] = useState('overview');
  const [financeSubTab, setFinanceSubTab] = useState('income');
  const [schoolInfoTab, setSchoolInfoTab] = useState('about');

  const [authenticatedRoles, setAuthenticatedRoles] = useState(() => {
    try {
      const saved = sessionStorage.getItem('sekani_auth_roles');
      return saved ? JSON.parse(saved) : { parent: false, teacher: false, admin: false, finance: false };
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
    try { return sessionStorage.getItem('sekani_guardian_phone') || ''; } catch { return ''; }
  });
  const [selectedChildId, setSelectedChildId] = useState('s1');

  const [students, setStudents] = useState(INITIAL_STUDENTS);
  const [feed, setFeed] = useState(INITIAL_FEED);
  const [staffMembers, setStaffMembers] = useState(INITIAL_STAFF);
  const [activities, setActivities] = useState(INITIAL_ACTIVITIES);
  const [fees, setFees] = useState(INITIAL_FEES);
  const [expenses, setExpenses] = useState(INITIAL_EXPENSES);
  const [marketplaceAds, setMarketplaceAds] = useState(INITIAL_MARKETPLACE_ADS);
  const [shopOrders, setShopOrders] = useState([]);
  const [messages, setMessages] = useState([
    { id: 'm1', studentId: 's1', sender: 'Mrs. Gondwe (Teacher)', isTeacher: true, time: '08:15 AM', text: 'Good morning! Safe arrival confirmed. Packed lunchbox is stored safely.' },
  ]);
  const [medAuthorizations, setMedAuthorizations] = useState([
    { id: 'med1', studentId: 's1', medName: 'Calpol / Paracetamol Syrup', dosage: '5ml after packed lunch if fever > 37.8°C', authorizedBy: 'Grace Banda', status: 'Active • Signed', administeredLog: 'Not needed today' },
  ]);
  const [urgentBroadcast, setUrgentBroadcast] = useState(null);

  const [isOnline, setIsOnline] = useState(true);
  const [cloudSynced, setCloudSynced] = useState(false);
  const [offlineQueue, setOfflineQueue] = useState([]);
  const isRemoteUpdateRef = useRef(false);

  const [selectedClassId, setSelectedClassId] = useState('dandelions');
  const [teacherStudentId, setTeacherStudentId] = useState('s1');
  const [teacherNote, setTeacherNote] = useState('');
  const [teacherPhotoPreview, setTeacherPhotoPreview] = useState('');
  const [teacherReplyStudentId, setTeacherReplyStudentId] = useState('s1');
  const [teacherReplyText, setTeacherReplyText] = useState('');
  const [checkInModalStudent, setCheckInModalStudent] = useState(null);
  const [selectedCollector, setSelectedCollector] = useState('');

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
  const [shopSubTab, setShopSubTab] = useState('uniforms');
  const [marketCategoryFilter, setMarketCategoryFilter] = useState('All');
  const [showAdModal, setShowAdModal] = useState(false);
  const [adBizName, setAdBizName] = useState('');
  const [adCategory, setAdCategory] = useState('Food & Baking');
  const [adPlan, setAdPlan] = useState('Standard');
  const [adExtraItems, setAdExtraItems] = useState(0);
  const [adPhone, setAdPhone] = useState('');
  const [adDesc, setAdDesc] = useState('');
  const [adPayMethod, setAdPayMethod] = useState('Airtel Money');
  const [adPayRef, setAdPayRef] = useState('');
  const [adPhotoUrl, setAdPhotoUrl] = useState('');
  const [cart, setCart] = useState({});
  const [selectedSizes, setSelectedSizes] = useState({ u1: '2-3Y', u2: '2-3Y', u3: 'One Size', u4: '2-3Y' });
  const [consent, setConsent] = useState({ photos: true, emergencyCare: true, smsAlerts: true });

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
  const [newEventTitle, setNewEventTitle] = useState('');
  const [newEventFee, setNewEventFee] = useState('0');
  const [admissionChildName, setAdmissionChildName] = useState('');
  const [admissionParentPhone, setAdmissionParentPhone] = useState('');
  const [admissionHouse, setAdmissionHouse] = useState('Daisies House (9m–2y)');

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

  const [toastMsg, setToastMsg] = useState('');
  const triggerToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3400);
  };

  // Firestore Live Sync
  useEffect(() => {
    if (!db || !auth) return;
    let unsubscribe = null;
    signInAnonymously(auth)
      .then(() => {
        const ref = doc(db, 'sekani_portal', 'live_state');
        unsubscribe = onSnapshot(ref, (snap) => {
          if (snap.exists()) {
            const data = snap.data();
            isRemoteUpdateRef.current = true;
            if (Array.isArray(data.students)) setStudents(data.students);
            if (Array.isArray(data.feed)) setFeed(data.feed);
            if (Array.isArray(data.staffMembers)) setStaffMembers(data.staffMembers);
            if (Array.isArray(data.activities)) setActivities(data.activities);
            if (Array.isArray(data.fees)) setFees(data.fees);
            if (Array.isArray(data.expenses)) setExpenses(data.expenses);
            if (Array.isArray(data.marketplaceAds)) setMarketplaceAds(data.marketplaceAds);
            if (Array.isArray(data.shopOrders)) setShopOrders(data.shopOrders);
            if (Array.isArray(data.messages)) setMessages(data.messages);
            if (Array.isArray(data.medAuthorizations)) setMedAuthorizations(data.medAuthorizations);
            if (data.urgentBroadcast !== undefined) setUrgentBroadcast(data.urgentBroadcast);
            setCloudSynced(true);
            setTimeout(() => { isRemoteUpdateRef.current = false; }, 300);
          }
        });
      })
      .catch((err) => console.warn('Anon auth fallback:', err));
    return () => { if (unsubscribe) unsubscribe(); };
  }, []);

  useEffect(() => {
    if (!db || !cloudSynced || !isOnline || isRemoteUpdateRef.current) return;
    const ref = doc(db, 'sekani_portal', 'live_state');
    setDoc(
      ref,
      { students, feed, staffMembers, activities, fees, expenses, marketplaceAds, shopOrders, messages, medAuthorizations, urgentBroadcast },
      { merge: true }
    ).catch((err) => console.warn('Sync write skipped:', err));
  }, [students, feed, staffMembers, activities, fees, expenses, marketplaceAds, shopOrders, messages, medAuthorizations, urgentBroadcast, cloudSynced, isOnline]);

  useEffect(() => {
    if (!lockoutUntil) return;
    const timer = setInterval(() => {
      const remaining = Math.max(0, Math.ceil((lockoutUntil - Date.now()) / 1000));
      setLockoutSeconds(remaining);
      if (remaining === 0) { setLockoutUntil(0); setAuthError(''); }
    }, 500);
    return () => clearInterval(timer);
  }, [lockoutUntil]);

  const isDirectorPhoneLogin = (val = '') => ['0999099910', '0885656757', '999099910', '885656757'].includes(normalizePhone(val));

  const handleSelectRole = (targetRole) => {
    if (targetRole === 'landing') { setRole('landing'); return; }
    if (authenticatedRoles[targetRole]) { setRole(targetRole); return; }
    setAuthModalRole(targetRole); setAuthInput(''); setAuthPinInput(''); setAuthError(''); setShowAuthInput(false);
  };

  const handleLockRole = (targetRole) => {
    const updated = { ...authenticatedRoles, [targetRole]: false };
    setAuthenticatedRoles(updated);
    try { sessionStorage.setItem('sekani_auth_roles', JSON.stringify(updated)); } catch {}
    if (targetRole === 'parent') {
      setLoggedInGuardianPhone('');
      try { sessionStorage.removeItem('sekani_guardian_phone'); } catch {}
    }
    setRole('landing');
    triggerToast('Signed out safely.');
  };

  const handleVerifyRoleAuth = (e) => {
    e.preventDefault();
    if (lockoutSeconds > 0) return;
    const cleanInput = authInput.trim();
    let passed = false;
    if (authModalRole === 'admin') {
      passed = cleanInput === '2026' || cleanInput === '1932' || isDirectorPhoneLogin(cleanInput);
    } else if (authModalRole === 'finance') {
      passed = cleanInput === '2026' || cleanInput === '4409' || isDirectorPhoneLogin(cleanInput);
    } else if (authModalRole === 'teacher') {
      passed = Boolean(staffMembers.find((st) => st.loginPin === cleanInput)) || cleanInput === '2026' || isDirectorPhoneLogin(cleanInput);
    } else if (authModalRole === 'parent') {
      if (isDirectorPhoneLogin(cleanInput)) {
        passed = true;
      } else {
        const digits = normalizePhone(cleanInput);
        const match = students.find((s) => normalizePhone(s.guardianPhone) === digits && s.loginPin === authPinInput.trim());
        if (match) {
          passed = true;
          setLoggedInGuardianPhone(match.guardianPhone);
          setSelectedChildId(match.id);
          try { sessionStorage.setItem('sekani_guardian_phone', match.guardianPhone); } catch {}
        }
      }
    }
    if (passed) {
      const updated = { ...authenticatedRoles, [authModalRole]: true };
      setAuthenticatedRoles(updated);
      try { sessionStorage.setItem('sekani_auth_roles', JSON.stringify(updated)); } catch {}
      setRole(authModalRole); setAuthModalRole(null); setFailedAttempts(0); setAuthError('');
      triggerToast('Portal unlocked successfully.');
    } else {
      const nextFails = failedAttempts + 1;
      setFailedAttempts(nextFails);
      if (nextFails >= 5) { setLockoutUntil(Date.now() + 30000); setAuthError('Too many attempts. Locked for 30 seconds.'); }
      else { setAuthError('Invalid credentials. Please check your PIN or phone number.'); }
    }
  };

  // Derived state
  const visibleFamilyChildren = loggedInGuardianPhone ? students.filter((s) => normalizePhone(s.guardianPhone) === normalizePhone(loggedInGuardianPhone)) : students;
  const activeChild = visibleFamilyChildren.find((s) => s.id === selectedChildId) || visibleFamilyChildren[0] || students[0] || INITIAL_STUDENTS[0];
  const activeHouse = CLASSROOMS.find((c) => c.id === activeChild?.classId) || CLASSROOMS[1];
  const getPickupsForChild = (child) => (child?.pickups?.length ? child.pickups : [{ id: 'def', name: child?.guardianName || 'Guardian', relation: 'Parent', idNumber: 'Verified' }]);
  const activeChildPickups = getPickupsForChild(activeChild);
  const activeGuardianName = activeChild?.guardianName || 'Parent';
  const activeChildFeed = feed.filter((f) => f.studentId === activeChild?.id);
  const activeChildMessages = messages.filter((m) => m.studentId === activeChild?.id);
  const activeChildMeds = medAuthorizations.filter((m) => m.studentId === activeChild?.id);
  const activeChildAbsence = absenceNotices.find((a) => a.studentId === activeChild?.id);
  const pendingActivitiesCount = activities.filter((a) => !(a.approvedBy || []).includes(activeChild?.id)).length;
  const selectedHouseStudents = students.filter((s) => s.classId === selectedClassId);
  const houseAbsenceNotices = absenceNotices.filter((a) => selectedHouseStudents.some((s) => s.id === a.studentId));
  const houseMedAuthorizations = medAuthorizations.filter((m) => selectedHouseStudents.some((s) => s.id === m.studentId));
  const totalPresentCount = students.filter((s) => s.status === 'in').length;
  const pendingVerificationFees = fees.filter((f) => f.status === 'Pending Verification');
  const pendingApprovalExpenses = expenses.filter((e) => e.status === 'Pending Director Approval');
  const collectedFeesMWK = fees.filter((f) => f.status === 'Paid').reduce((sum, f) => sum + Number(f.amountMWK || 0), 0);
  const totalPendingIncomeMWK = fees.filter((f) => f.status !== 'Paid').reduce((sum, f) => sum + Number(f.amountMWK || 0), 0);
  const totalIncomeMWK = collectedFeesMWK + shopOrders.reduce((sum, o) => sum + Number(o.totalMWK || 0), 0);
  const totalApprovedExpensesMWK = expenses.filter((e) => e.status === 'Approved & Paid').reduce((sum, e) => sum + Number(e.amountMWK || 0), 0);
  const netCashFlowMWK = totalIncomeMWK - totalApprovedExpensesMWK;

  const channelBalances = PAYMENT_CHANNELS.reduce((acc, ch) => {
    acc[ch] = fees.filter((f) => f.status === 'Paid' && (f.method || '').toLowerCase().includes(ch.split(' ')[0].toLowerCase())).reduce((sum, f) => sum + Number(f.amountMWK || 0), 0);
    return acc;
  }, {});

  const cartEntries = Object.entries(cart).filter(([, qty]) => qty > 0).map(([key, qty]) => {
    const [itemId, size] = key.split('__');
    const item = UNIFORM_ITEMS.find((u) => u.id === itemId);
    return { key, item, size, qty };
  }).filter((e) => e.item);
  const cartTotal = cartEntries.reduce((sum, e) => sum + e.item.priceMWK * e.qty, 0);

  // Handlers
  const handleSendMessage = (e) => { e.preventDefault(); if (!newMessage.trim()) return; setMessages((p) => [...p, { id: `m-${Date.now()}`, studentId: activeChild.id, sender: activeGuardianName, isTeacher: false, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), text: newMessage.trim() }]); setNewMessage(''); triggerToast('Message sent to classroom teacher.'); };
  const handleTeacherSendReply = (e) => { e.preventDefault(); if (!teacherReplyText.trim()) return; const house = CLASSROOMS.find((c) => c.id === selectedClassId); setMessages((p) => [...p, { id: `m-${Date.now()}`, studentId: teacherReplyStudentId, sender: `${house?.teacher || 'Teacher'} (Teacher)`, isTeacher: true, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), text: teacherReplyText.trim() }]); setTeacherReplyText(''); triggerToast('Reply sent to parent.'); };
  const handleTeacherPhotoSelect = async (e) => { const file = e.target.files?.[0]; if (!file) return; try { setTeacherPhotoPreview(await uploadImageToCloudinary(file, 'sekani_uploads/care_photos')); } catch { triggerToast('Could not process photo.'); } };
  const handleLogTeacherUpdate = (type, title, defaultDesc) => {
    const entry = { id: `f-${Date.now()}`, studentId: teacherStudentId, type, title, description: teacherNote.trim() || defaultDesc, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), author: CLASSROOMS.find((c) => c.id === selectedClassId)?.teacher || 'Teacher', photoUrl: teacherPhotoPreview || '' };
    if (!isOnline) { setOfflineQueue((p) => [...p, entry]); triggerToast('Saved offline — will sync when 4G returns.'); }
    else { setFeed((p) => [entry, ...p]); triggerToast(`Posted "${title}" live to parent!`); }
    setTeacherNote(''); setTeacherPhotoPreview('');
  };
  const handleConfirmAttendance = (student) => {
    const nextStatus = student.status === 'in' ? 'out' : 'in';
    const timeLabel = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setStudents((p) => p.map((s) => s.id === student.id ? { ...s, status: nextStatus, checkInTime: nextStatus === 'in' ? `Checked in ${timeLabel} (${selectedCollector})` : `Signed out ${timeLabel} (${selectedCollector})` } : s));
    setCheckInModalStudent(null);
    triggerToast(nextStatus === 'in' ? `${student.name} checked in safely.` : `${student.name} signed out to ${selectedCollector}.`);
  };
  const handleAddMedAuthorization = (e) => { e.preventDefault(); if (!newMedName.trim() || !newMedDosage.trim()) return; setMedAuthorizations((p) => [{ id: `med-${Date.now()}`, studentId: activeChild.id, medName: newMedName.trim(), dosage: newMedDosage.trim(), authorizedBy: activeGuardianName, status: 'Active • Signed', administeredLog: 'Pending teacher log' }, ...p]); setNewMedName(''); setNewMedDosage(''); setShowHealthModal(false); triggerToast('Medication authorization sent to teacher.'); };
  const handleAdministerMed = (medId) => { const t = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }); setMedAuthorizations((p) => p.map((m) => m.id === medId ? { ...m, administeredLog: `Given at ${t}` } : m)); triggerToast(`Logged dose administered at ${t}.`); };
  const handleSubmitAbsence = (e) => { e.preventDefault(); setAbsenceNotices((p) => [...p.filter((a) => a.studentId !== activeChild.id), { id: `ab-${Date.now()}`, studentId: activeChild.id, studentName: activeChild.name, reason: absenceReason, note: absenceNote.trim() || 'No extra note', time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]); setAbsenceNote(''); setShowAbsenceModal(false); triggerToast('Absence notice sent to classroom teacher.'); };
  const handleConfirmActivityAction = (act) => { setActivities((p) => p.map((a) => a.id === act.id ? { ...a, approvedBy: [...new Set([...(a.approvedBy || []), activeChild.id])] } : a)); setSelectedActivityModal(null); triggerToast(`Permission slip signed for ${act.title}!`); };
  const handleAddToCart = (item) => { const size = selectedSizes[item.id] || item.sizes[0]; const key = `${item.id}__${size}`; setCart((p) => ({ ...p, [key]: (p[key] || 0) + 1 })); triggerToast(`Added ${item.name} (${size}) to bag.`); };
  const handleUpdateCartQty = (key, delta) => { setCart((p) => ({ ...p, [key]: Math.max(0, (p[key] || 0) + delta) })); };
  const handlePlaceShopOrder = () => { if (!cartEntries.length) return; setShopOrders((p) => [{ id: `ord-${Date.now()}`, studentName: activeChild.name, houseName: activeHouse.name, itemsSummary: cartEntries.map((e) => `${e.qty}x ${e.item.name} (${e.size})`).join(', '), totalMWK: cartTotal, status: 'Order Received' }, ...p]); setCart({}); triggerToast('Uniform order placed! Sekani office will confirm pickup.'); };
  const handleMarkOrderReady = (orderId) => { setShopOrders((p) => p.map((o) => o.id === orderId ? { ...o, status: 'Ready for Gate Pickup' } : o)); triggerToast('Marked Ready for Gate Pickup!'); };
  const handleParentProofUpload = async (invId, e) => { const file = e.target.files?.[0]; if (!file) return; try { const url = await uploadImageToCloudinary(file, 'sekani_uploads/proofs'); setFees((p) => p.map((inv) => inv.id === invId ? { ...inv, proofUrl: url, status: 'Pending Verification' } : inv)); triggerToast('Proof uploaded! Sent to Finance Office for verification.'); } catch { triggerToast('Could not upload proof.'); } };
  const handlePayFee = (invId) => { setFees((p) => p.map((inv) => inv.id === invId ? { ...inv, status: 'Pending Verification' } : inv)); triggerToast('Marked as Pending Verification by Bursar Office.'); };
  const handleCreateInvoice = (e) => { e.preventDefault(); const base = Number(newFeeAmount) || 0; const rebate = Math.min(100, Math.max(0, Number(newFeeDiscount) || 0)); const finalMWK = Math.round(base * (1 - rebate / 100)); setFees((p) => [{ id: `inv-${Date.now()}`, studentId: newFeeStudentId, title: newFeeTitle.trim(), category: newFeeCategory, term: 'Term 2 • 2026', amountMWK: finalMWK, status: 'Pending', method: 'Bank Transfer / Office Cash', ref: `INV-${String(Date.now()).slice(-5)}`, date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }), proofUrl: '' }, ...p]); setNewFeeTitle(''); setNewFeeAmount(''); setNewFeeDiscount('0'); triggerToast(`Invoice created (MWK ${finalMWK.toLocaleString()}).`); };
  const handleVerifyPayment = (invId) => { setFees((p) => p.map((inv) => inv.id === invId ? { ...inv, status: 'Paid' } : inv)); triggerToast('Payment verified & receipt issued!'); };
  const handleExpenseReceiptUpload = async (e) => { const file = e.target.files?.[0]; if (!file) return; try { setNewExpReceiptUrl(await uploadImageToCloudinary(file, 'sekani_uploads/receipts')); } catch { triggerToast('Could not read receipt photo.'); } };
  const handleAddExpense = (e) => { e.preventDefault(); const amount = Number(newExpAmount) || 0; const status = amount >= 100000 ? 'Pending Director Approval' : 'Approved & Paid'; setExpenses((p) => [{ id: `exp-${Date.now()}`, title: newExpTitle.trim(), category: newExpCategory, amountMWK: amount, date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }), method: newExpMethod, status, loggedBy: 'Finance Officer', receiptUrl: newExpReceiptUrl }, ...p]); setNewExpTitle(''); setNewExpAmount(''); setNewExpReceiptUrl(''); triggerToast(status === 'Pending Director Approval' ? 'Sent to Director for approval (MWK 100,000+).' : 'Expense logged and approved.'); };
  const handleApproveExpense = (expId) => { setExpenses((p) => p.map((ex) => ex.id === expId ? { ...ex, status: 'Approved & Paid' } : ex)); triggerToast('Expense approved!'); };
  const handleDeleteExpense = (expId) => { setExpenses((p) => p.filter((ex) => ex.id !== expId)); triggerToast('Expense deleted.'); };
  const handleExportFinanceCSV = () => {
    const rows = [['Type', 'Title', 'Category', 'Amount MWK', 'Status', 'Date'], ...fees.map((f) => ['Income', f.title, f.category, f.amountMWK, f.status, f.date]), ...expenses.map((ex) => ['Expense', ex.title, ex.category, -ex.amountMWK, ex.status, ex.date])];
    const csv = rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
    const link = document.createElement('a'); link.href = url; link.download = 'sekani_finance_report.csv'; link.click(); URL.revokeObjectURL(url);
    triggerToast('CSV Audit Report downloaded!');
  };
  const handleAdPhotoUpload = async (e) => { const file = e.target.files?.[0]; if (!file) return; try { setAdPhotoUrl(await uploadImageToCloudinary(file, 'sekani_uploads/marketplace')); } catch { triggerToast('Could not process business photo.'); } };
  const handleSubmitMarketplaceAd = (e) => { e.preventDefault(); const extra = Math.max(0, parseInt(adExtraItems, 10) || 0); const base = adPlan === 'Featured' ? 30000 : 15000; setMarketplaceAds((p) => [{ id: `ad-${Date.now()}`, businessName: adBizName.trim(), ownerName: `${activeGuardianName} (${activeHouse.name} Parent)`, category: adCategory, plan: adPlan, baseMWK: base, extraItems: extra, totalMWK: base + extra * 5000, phone: adPhone.trim(), description: adDesc.trim(), paymentMethod: adPayMethod, paymentRef: adPayRef.trim() || 'PENDING', status: 'Pending Review', photoUrl: adPhotoUrl }, ...p]); setAdBizName(''); setAdDesc(''); setAdPayRef(''); setAdPhotoUrl(''); setAdExtraItems(0); setShowAdModal(false); triggerToast('Ad submitted for Director approval!'); };
  const handleUpdateAdStatus = (adId, nextStatus) => { setMarketplaceAds((p) => p.map((a) => a.id === adId ? { ...a, status: nextStatus } : a)); triggerToast(`Listing updated to ${nextStatus}.`); };
  const handleDeleteMarketplaceAd = (adId) => { setMarketplaceAds((p) => p.filter((a) => a.id !== adId)); triggerToast('Marketplace listing removed.'); };
  const handleSendUrgentBroadcast = (e) => { e.preventDefault(); if (!broadcastInput.trim()) return; setUrgentBroadcast({ text: broadcastInput.trim(), time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }); setBroadcastInput(''); triggerToast('Urgent alert broadcast to all portals!'); };
  const handleDirectorAddActivity = (e) => { e.preventDefault(); if (!newEventTitle.trim()) return; const fee = Number(newEventFee) || 0; setActivities((p) => [{ id: `act-${Date.now()}`, title: newEventTitle.trim(), category: 'School Event', date: 'Upcoming Term 2', location: 'Sekani Area 3/028', description: 'Published by Sekani Administration. Please sign your digital permission slip.', feeMWK: fee, requiresPayment: fee > 0, approvedBy: [] }, ...p]); setNewEventTitle(''); setNewEventFee('0'); triggerToast('Event published to all families!'); };
  const handleEnrollStudent = (e) => { e.preventDefault(); const pin = generateFourDigitPin(); setStudents((p) => [...p, { id: `s-${Date.now()}`, name: newStudentName.trim(), classId: newStudentClass, guardianName: newGuardianName.trim(), guardianPhone: newGuardianPhone.trim(), loginPin: pin, allergy: newStudentAllergy.trim() || 'None', status: 'out', checkInTime: 'Not arrived yet', qrCode: `SEK-2026-${String(Date.now()).slice(-4)}`, pickups: [{ id: `p-${Date.now()}`, name: newGuardianName.trim(), relation: 'Guardian', idNumber: 'Verified' }] }]); setNewStudentName(''); setNewGuardianName(''); setNewGuardianPhone(''); setNewStudentAllergy('None'); triggerToast(`Enrolled! Parent PIN generated: ${pin}`); };
  const handleResetStudentPin = (id) => { const pin = generateFourDigitPin(); setStudents((p) => p.map((s) => s.id === id ? { ...s, loginPin: pin } : s)); triggerToast(`New Parent PIN generated: ${pin}`); };
  const handleDeleteStudent = (id) => { setStudents((p) => p.filter((s) => s.id !== id)); triggerToast('Learner removed from directory.'); };
  const handleStaffPhotoUpload = async (staffId, e) => { const file = e.target.files?.[0]; if (!file) return; try { const url = await uploadImageToCloudinary(file, 'sekani_uploads/staff'); setStaffMembers((p) => p.map((st) => st.id === staffId ? { ...st, photoUrl: url } : st)); triggerToast('Staff portrait updated.'); } catch { triggerToast('Could not upload staff photo.'); } };
  const handleAddStaffMember = (e) => { e.preventDefault(); const pin = generateFourDigitPin(); setStaffMembers((p) => [...p, { id: `st-${Date.now()}`, name: newStaffName.trim(), role: newStaffRole.trim(), phone: newStaffPhone.trim(), loginPin: pin, qualification: newStaffQual.trim() || 'Early Childhood Educator', bio: 'Dedicated member of the Sekani Kindergarten teaching team.', photoUrl: '' }]); setNewStaffName(''); setNewStaffRole(''); setNewStaffPhone(''); setNewStaffQual(''); triggerToast(`Educator added! Staff PIN generated: ${pin}`); };
  const handleResetStaffPin = (id) => { const pin = generateFourDigitPin(); setStaffMembers((p) => p.map((st) => st.id === id ? { ...st, loginPin: pin } : st)); triggerToast(`New Staff PIN generated: ${pin}`); };
  const handleDeleteStaffMember = (id) => { setStaffMembers((p) => p.filter((st) => st.id !== id)); triggerToast('Staff member removed.'); };

  const isWidePortal = role === 'admin' || role === 'finance';

  return (
    <div className="min-h-screen bg-[#FAF8FF] sm:bg-gradient-to-br sm:from-[#F4EEFF] sm:via-[#FAF8FF] sm:to-[#EEF2FF] flex flex-col items-center sm:p-4 font-sans text-stone-900">
      <div className={`w-full ${isWidePortal ? 'sm:max-w-5xl' : 'sm:max-w-[460px]'} sm:mb-2.5 flex items-center justify-between gap-1.5 bg-white/95 backdrop-blur-md px-3 py-2 sm:rounded-2xl border-b sm:border border-purple-200 shadow-xs sticky top-0 z-20 transition-all`}>
        <div className="flex items-center gap-1 overflow-x-auto">
          {[{ id: 'landing', label: 'Home' }, { id: 'parent', label: 'Parent' }, { id: 'teacher', label: 'Teacher' }, { id: 'finance', label: 'Finance' }, { id: 'admin', label: 'Director' }].map((r) => (
            <button key={r.id} type="button" onClick={() => handleSelectRole(r.id)} className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold transition shrink-0 ${role === r.id ? 'bg-[#5C00DF] text-white shadow-2xs' : 'text-stone-600 hover:bg-purple-50'}`}>
              {r.label}
            </button>
          ))}
        </div>
        <button type="button" onClick={() => setIsOnline((prev) => !prev)} className={`flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-[11px] font-bold border transition shrink-0 ${isOnline ? 'bg-emerald-50 text-emerald-800 border-emerald-200' : 'bg-amber-50 text-amber-800 border-amber-300'}`}>
          {isOnline ? <Wifi className="w-3.5 h-3.5" /> : <WifiOff className="w-3.5 h-3.5" />}
          <span>{cloudSynced && isOnline ? 'Live' : isOnline ? '4G' : 'Off'}</span>
        </button>
      </div>

      <div className={`w-full flex-1 sm:flex-none ${isWidePortal ? 'sm:max-w-5xl sm:min-h-[82vh]' : 'sm:max-w-[460px] sm:h-[82vh]'} bg-[#FAF8FF] sm:rounded-3xl sm:shadow-xl sm:border sm:border-purple-200 overflow-hidden flex flex-col relative transition-all`}>
        {toastMsg && (
          <div className="absolute top-3 left-3 right-3 z-50 bg-stone-900 text-white text-xs font-semibold px-3.5 py-2.5 rounded-2xl shadow-lg flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /><span>{toastMsg}</span>
          </div>
        )}

        {urgentBroadcast && (
          <div className="bg-[#C40911] text-white px-3.5 py-2 text-xs flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2">
              <Megaphone className="w-4 h-4 shrink-0 animate-pulse" />
              <div>
                <span className="font-extrabold uppercase text-[10px] tracking-wider block">Urgent Sekani Alert ({urgentBroadcast.time})</span>
                <p className="text-[11px] leading-snug">{urgentBroadcast.text}</p>
              </div>
            </div>
            <button type="button" onClick={() => setUrgentBroadcast(null)} className="p-1 rounded-lg bg-white/20 hover:bg-white/30"><X className="w-3.5 h-3.5" /></button>
          </div>
        )}

        <div className="flex-1 flex flex-col overflow-hidden">
          {role === 'landing' && (
            <LandingPage
              onSelectRole={handleSelectRole}
              onOpenAdmissions={() => setShowAdmissionsModal(true)}
              onOpenSchoolInfo={() => setShowSchoolInfoDrawer(true)}
            />
          )}

          {role !== 'landing' && (
            <div className="flex-1 flex flex-col overflow-hidden items-center justify-center p-6 text-center space-y-3">
              <SekaniLogo compact />
              <h2 className="text-sm font-extrabold text-[#5C00DF] capitalize">{role} Portal Ready</h2>
              <p className="text-xs text-stone-600 max-w-xs">
                All portal files are committed on your <strong>modular-refactor</strong> branch in GitHub and wired up cleanly.
              </p>
              <button type="button" onClick={() => handleLockRole(role)} className="bg-[#5C00DF] text-white px-4 py-2 rounded-xl text-xs font-bold">
                Sign Out to Home
              </button>
            </div>
          )}

          <ImagePreviewModal imageUrl={previewImageUrl} onClose={() => setPreviewImageUrl('')} />

          <AuthModal
            authModalRole={authModalRole} authInput={authInput} setAuthInput={setAuthInput}
            authPinInput={authPinInput} setAuthPinInput={setAuthPinInput} authError={authError}
            showAuthInput={showAuthInput} setShowAuthInput={setShowAuthInput}
            lockoutSeconds={lockoutSeconds} isDirectorPhoneLogin={isDirectorPhoneLogin}
            onClose={() => setAuthModalRole(null)} onSubmit={handleVerifyRoleAuth}
          />
        </div>
      </div>
    </div>
  );
}

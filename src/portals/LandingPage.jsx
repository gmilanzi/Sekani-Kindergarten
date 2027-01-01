import React from 'react';
import {
  ChevronRight,
  Heart,
  Mail,
  MapPin,
  Phone,
  Shield,
  Sparkles,
  UserCheck,
  Utensils,
  Wallet,
} from 'lucide-react';

// =========================================================================
// INLINE CONSTANTS (Self-contained for single-file preview compilation)
// Note: In your GitHub repo you can import CLASSROOMS from '../data/initialData.js'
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

// =========================================================================
// INLINE LOGO COMPONENT (Self-contained for single-file preview compilation)
// Note: In your GitHub repo you can import SekaniLogo from '../components/SekaniLogo.jsx'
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
// LANDING PAGE — Public Sekani Kindergarten welcome & role selector
// =========================================================================
export default function LandingPage({
  onSelectRole = () => {},
  onOpenAdmissions = () => {},
  onOpenSchoolInfo = () => {},
}) {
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
        <button
          type="button"
          onClick={() => onSelectRole('parent')}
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
            type="button"
            onClick={() => onSelectRole('teacher')}
            className="bg-white hover:bg-purple-50 border border-purple-200 p-2.5 rounded-2xl text-left transition shadow-2xs"
          >
            <div className="w-7 h-7 rounded-xl bg-blue-50 text-[#1524E1] flex items-center justify-center mb-1.5">
              <UserCheck className="w-4 h-4" />
            </div>
            <p className="text-[11px] font-extrabold text-stone-900">Teacher</p>
            <p className="text-[9px] text-stone-500">Class logs</p>
          </button>

          <button
            type="button"
            onClick={() => onSelectRole('finance')}
            className="bg-white hover:bg-emerald-50 border border-emerald-200 p-2.5 rounded-2xl text-left transition shadow-2xs"
          >
            <div className="w-7 h-7 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-1.5">
              <Wallet className="w-4 h-4" />
            </div>
            <p className="text-[11px] font-extrabold text-stone-900">Finance</p>
            <p className="text-[9px] text-stone-500">MWK & reports</p>
          </button>

          <button
            type="button"
            onClick={() => onSelectRole('admin')}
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
          type="button"
          onClick={onOpenAdmissions}
          className="bg-[#C40911] hover:bg-red-700 text-white py-3 px-3 rounded-2xl text-xs font-bold shadow-xs transition"
        >
          Book Visit / Apply
        </button>
        <button
          type="button"
          onClick={onOpenSchoolInfo}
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
  );
}

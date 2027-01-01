import React from 'react';
import {
  Calendar,
  CalendarOff,
  CheckCircle2,
  ChevronRight,
  Clock,
  CreditCard,
  Download,
  Home,
  Lock,
  MessageCircle,
  Pill,
  QrCode,
  Send,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Upload,
  Utensils,
} from 'lucide-react';

// =========================================================================
// INLINE CONSTANTS (Self-contained for single-file preview compilation)
// Note: In your GitHub repo you can import these from '../data/initialData.js'
// =========================================================================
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

const MARKETPLACE_CATEGORIES = [
  'All',
  'Food & Baking',
  'Kids & Clothing',
  'Tutoring & Care',
  'Health & Beauty',
  'Transport & Auto',
  'Services',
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
  return null;
}

// =========================================================================
// PARENT PORTAL — Today, Events, Fees, Shop/Marketplace, Chat & Safety
// =========================================================================
export default function ParentPortal({
  activeChild = { name: 'Learner', checkInTime: 'Not arrived yet', status: 'out', id: 's1', guardianPhone: '' },
  activeHouse = { name: 'Dandelions House', teacher: 'Teacher' },
  visibleFamilyChildren = [],
  setSelectedChildId,
  parentTab,
  setParentTab,
  todaySubView,
  setTodaySubView,
  activeChildMeds = [],
  activeChildAbsence = null,
  activeChildFeed = [],
  activeChildMessages = [],
  activeChildPickups = [],
  activities = [],
  pendingActivitiesCount = 0,
  fees = [],
  shopSubTab,
  setShopSubTab,
  cartEntries = [],
  cartTotal = 0,
  selectedSizes = {},
  setSelectedSizes,
  marketplaceAds = [],
  marketCategoryFilter,
  setMarketCategoryFilter,
  newMessage,
  setNewMessage,
  consent = { photos: true, emergencyCare: true, smsAlerts: true },
  setConsent,
  onOpenQrModal,
  onOpenHealthModal,
  onOpenAbsenceModal,
  onOpenSchoolInfo,
  onClearAbsence,
  onSelectActivityModal,
  onParentProofUpload,
  onPayFee,
  onPlaceShopOrder,
  onUpdateCartQty,
  onAddToCart,
  onOpenAdModal,
  onSendMessage,
  onTriggerToast,
  onLockParent,
}) {
  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* Header */}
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
              type="button"
              onClick={onOpenQrModal}
              className="bg-white text-[#5C00DF] px-2.5 py-2 rounded-xl text-[11px] font-extrabold flex items-center gap-1 shadow-xs"
            >
              <QrCode className="w-4 h-4" />
              <span>Gate QR</span>
            </button>
            <button
              type="button"
              onClick={onLockParent}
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
                type="button"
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

      {/* Main Scrollable Content */}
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
                type="button"
                onClick={onOpenSchoolInfo}
                className="text-[11px] font-bold text-[#5C00DF] bg-purple-50 px-2.5 py-1.5 rounded-xl"
              >
                School Info
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={onOpenHealthModal}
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
                type="button"
                onClick={onOpenAbsenceModal}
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
                  type="button"
                  onClick={() => onClearAbsence(activeChild.id)}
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
                  type="button"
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
                        type="button"
                        onClick={() => onSelectActivityModal(act)}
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
                      type="button"
                      onClick={() =>
                        onTriggerToast(`Receipt ${inv.ref} verified (${inv.date})`)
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
                          onChange={(e) => onParentProofUpload(inv.id, e)}
                          className="hidden"
                        />
                      </label>
                      {inv.status === 'Pending' && (
                        <button
                          type="button"
                          onClick={() => onPayFee(inv.id)}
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
                type="button"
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
                type="button"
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
                      type="button"
                      onClick={onPlaceShopOrder}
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
                            type="button"
                            onClick={() => onUpdateCartQty(entry.key, -1)}
                            className="w-5 h-5 rounded-md bg-stone-100 font-bold text-stone-700"
                          >
                            -
                          </button>
                          <span className="font-extrabold text-stone-900 w-4 text-center">
                            {entry.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateCartQty(entry.key, 1)}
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
                              type="button"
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
                          type="button"
                          onClick={() => onAddToCart(item)}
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
                    type="button"
                    onClick={onOpenAdModal}
                    className="bg-white text-[#5C00DF] px-2.5 py-2 rounded-xl text-[10px] font-extrabold shrink-0 shadow-xs"
                  >
                    + Advertise
                  </button>
                </div>

                <div className="flex gap-1.5 overflow-x-auto pb-0.5">
                  {MARKETPLACE_CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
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

            <form onSubmit={onSendMessage} className="flex items-center gap-1.5 pt-1">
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

      {/* Bottom Navigation Bar */}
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
              type="button"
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
  );
}

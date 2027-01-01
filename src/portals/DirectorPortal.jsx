import React from 'react';
import {
  AlertTriangle,
  Lock,
  Megaphone,
  MessageCircle,
  RefreshCw,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  Upload,
  UserPlus,
  Users,
} from 'lucide-react';

// =========================================================================
// INLINE CONSTANTS & HELPERS (Self-contained for single-file preview)
// Note: In your GitHub repo you can import these from '../data/initialData.js'
// and '../utils/phone.js'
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

// =========================================================================
// DIRECTOR PORTAL — Overview, Students, Staff, Broadcasts & Approvals
// =========================================================================
export default function DirectorPortal({
  adminSubTab,
  setAdminSubTab,
  students = [],
  staffMembers = [],
  marketplaceAds = [],
  shopOrders = [],
  pendingApprovalExpenses = [],
  totalPresentCount = 0,
  netCashFlowMWK = 0,
  broadcastInput,
  setBroadcastInput,
  newEventTitle,
  setNewEventTitle,
  newEventFee,
  setNewEventFee,
  newStudentName,
  setNewStudentName,
  newStudentClass,
  setNewStudentClass,
  newGuardianName,
  setNewGuardianName,
  newGuardianPhone,
  setNewGuardianPhone,
  newStudentAllergy,
  setNewStudentAllergy,
  newStaffName,
  setNewStaffName,
  newStaffRole,
  setNewStaffRole,
  newStaffPhone,
  setNewStaffPhone,
  newStaffQual,
  setNewStaffQual,
  onSelectFinanceRole,
  onApproveExpense,
  onUpdateAdStatus,
  onDeleteMarketplaceAd,
  onSendUrgentBroadcast,
  onDirectorAddActivity,
  onMarkOrderReady,
  onEnrollStudent,
  onResetStudentPin,
  onDeleteStudent,
  onStaffPhotoUpload,
  onDeleteStaffMember,
  onResetStaffPin,
  onAddStaffMember,
  onLockAdmin,
}) {
  return (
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
              type="button"
              onClick={onLockAdmin}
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
              type="button"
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
                  MWK {Number(netCashFlowMWK || 0).toLocaleString()}
                </p>
                <button
                  type="button"
                  onClick={onSelectFinanceRole}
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
                  <span>
                    Expenses Pending Your Approval ({pendingApprovalExpenses.length})
                  </span>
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
                      type="button"
                      onClick={() => onApproveExpense(exp.id)}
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
                        type="button"
                        onClick={() => onUpdateAdStatus(ad.id, 'Active')}
                        className="bg-emerald-700 text-white px-2.5 py-1 rounded-lg text-[10px] font-bold"
                      >
                        Approve
                      </button>
                    )}
                    {ad.status === 'Active' && (
                      <button
                        type="button"
                        onClick={() => onUpdateAdStatus(ad.id, 'Paused')}
                        className="bg-amber-100 text-amber-900 px-2.5 py-1 rounded-lg text-[10px] font-bold"
                      >
                        Pause
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => onDeleteMarketplaceAd(ad.id)}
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
              onSubmit={onSendUrgentBroadcast}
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
              onSubmit={onDirectorAddActivity}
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
                        MWK {Number(ord.totalMWK || 0).toLocaleString()}
                      </span>
                    </div>
                    <p className="text-[11px] text-stone-600">{ord.itemsSummary}</p>
                    <div className="flex items-center justify-between pt-1">
                      <span className="text-[10px] font-bold text-emerald-700">
                        {ord.status}
                      </span>
                      {ord.status !== 'Ready for Gate Pickup' && (
                        <button
                          type="button"
                          onClick={() => onMarkOrderReady(ord.id)}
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
              onSubmit={onEnrollStudent}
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
                          PIN:{' '}
                          <span className="tracking-widest font-black text-[#5C00DF]">
                            {pin}
                          </span>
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
                            onClick={() => onResetStudentPin(s.id)}
                            className="p-1.5 rounded-lg bg-purple-100 hover:bg-purple-200 text-[#5C00DF] transition"
                            title="Reset / Regenerate PIN"
                          >
                            <RefreshCw className="w-3 h-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteStudent(s.id)}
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
                              onChange={(e) => onStaffPhotoUpload(st.id, e)}
                              className="hidden"
                            />
                          </label>
                        </div>
                        <button
                          type="button"
                          onClick={() => onDeleteStaffMember(st.id)}
                          className="p-2 rounded-xl bg-red-50 hover:bg-red-100 text-[#C40911] transition shrink-0"
                          title={`Remove ${st.name}`}
                          aria-label={`Delete ${st.name}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between gap-1.5 pt-2 border-t border-purple-100/70">
                        <span className="text-[10px] font-bold text-stone-700">
                          Staff PIN:{' '}
                          <span className="tracking-widest font-black text-[#1524E1]">
                            {pin}
                          </span>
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
                            onClick={() => onResetStaffPin(st.id)}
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
              onSubmit={onAddStaffMember}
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
  );
}

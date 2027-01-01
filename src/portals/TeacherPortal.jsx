import React from 'react';
import {
  CalendarOff,
  Camera,
  Lock,
  Pill,
  Send,
} from 'lucide-react';

// =========================================================================
// INLINE CONSTANTS (Self-contained for single-file preview compilation)
// Note: In your GitHub repo you can import these from '../data/initialData.js'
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

// =========================================================================
// TEACHER PORTAL — Classroom Care Logs, Gate Roll Call, Inbox & Meds
// =========================================================================
export default function TeacherPortal({
  offlineQueue = [],
  selectedClassId,
  setSelectedClassId,
  teacherSubTab,
  setTeacherSubTab,
  students = [],
  selectedHouseStudents = [],
  houseAbsenceNotices = [],
  houseMedAuthorizations = [],
  messages = [],
  teacherStudentId,
  setTeacherStudentId,
  teacherNote,
  setTeacherNote,
  teacherPhotoPreview,
  setTeacherPhotoPreview,
  teacherReplyStudentId,
  setTeacherReplyStudentId,
  teacherReplyText,
  setTeacherReplyText,
  getPickupsForChild,
  setSelectedCollector,
  setCheckInModalStudent,
  onTeacherPhotoSelect,
  onLogTeacherUpdate,
  onAdministerMed,
  onTeacherSendReply,
  onLockTeacher,
}) {
  return (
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
              type="button"
              onClick={onLockTeacher}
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
              type="button"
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
            type="button"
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
            type="button"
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
                      type="button"
                      onClick={() => onAdministerMed(m.id)}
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
              <form onSubmit={onTeacherSendReply} className="flex items-center gap-1.5 pt-1">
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
                    onChange={onTeacherPhotoSelect}
                    className="hidden"
                  />
                </label>
                {teacherPhotoPreview && (
                  <button
                    type="button"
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
                    type="button"
                    onClick={() =>
                      onLogTeacherUpdate(tpl.type, tpl.title, tpl.description)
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
                      type="button"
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
  )

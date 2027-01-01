import React from 'react';
import {
  Camera,
  CheckSquare,
  Download,
  FileSpreadsheet,
  Lock,
  Plus,
  Receipt,
  Trash2,
  TrendingUp,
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
// FINANCE PORTAL — Income, Expenses, Verification & Reports (MWK)
// =========================================================================
export default function FinancePortal({
  financeSubTab,
  setFinanceSubTab,
  students = [],
  fees = [],
  expenses = [],
  shopOrders = [],
  pendingVerificationFees = [],
  channelBalances = {},
  totalIncomeMWK = 0,
  totalApprovedExpensesMWK = 0,
  netCashFlowMWK = 0,
  collectedFeesMWK = 0,
  totalPendingIncomeMWK = 0,
  newFeeStudentId,
  setNewFeeStudentId,
  newFeeTitle,
  setNewFeeTitle,
  newFeeCategory,
  setNewFeeCategory,
  newFeeAmount,
  setNewFeeAmount,
  newFeeDiscount,
  setNewFeeDiscount,
  newExpTitle,
  setNewExpTitle,
  newExpCategory,
  setNewExpCategory,
  newExpAmount,
  setNewExpAmount,
  newExpMethod,
  setNewExpMethod,
  newExpReceiptUrl,
  setNewExpReceiptUrl,
  arrearsHouseFilter,
  setArrearsHouseFilter,
  setPreviewImageUrl,
  onCreateInvoice,
  onAddExpense,
  onExpenseReceiptUpload,
  onDeleteExpense,
  onVerifyPayment,
  onExportFinanceCSV,
  onLockFinance,
}) {
  return (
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
              type="button"
              onClick={onExportFinanceCSV}
              className="bg-white text-emerald-900 px-2.5 py-1.5 rounded-xl text-[10px] font-extrabold flex items-center gap-1 shadow-xs"
              title="Export CSV Report"
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              <span>CSV</span>
            </button>
            <button
              type="button"
              onClick={onLockFinance}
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
              type="button"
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
              onSubmit={onCreateInvoice}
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
              onSubmit={onAddExpense}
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
                    onChange={onExpenseReceiptUpload}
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
                      onClick={() => onDeleteExpense(exp.id)}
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
                        onClick={() => onVerifyPayment(f.id)}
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
              type="button"
              onClick={onExportFinanceCSV}
              className="w-full bg-[#5C00DF] hover:bg-[#4A00B5] text-white py-3 rounded-2xl text-xs font-extrabold flex items-center justify-center gap-2 shadow-sm"
            >
              <Download className="w-4 h-4" />
              <span>Download Full CSV / Excel Audit Report</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

import { Trash2 } from 'lucide-react';
import { deleteAdminEnquiry, updateAdminEnquiryStatus } from '../../lib/api.ts';
import { formatShortDate } from '../../lib/utils.ts';
import type { Enquiry, EnquiryStatus } from '../../types/index.ts';

interface AdminEnquiriesTabProps {
  token: string;
  enquiries: Enquiry[];
  onRefresh: () => Promise<void>;
}

const STATUSES: EnquiryStatus[] = ['new', 'contacted', 'quoted', 'closed'];

export function AdminEnquiriesTab({ token, enquiries, onRefresh }: AdminEnquiriesTabProps) {
  const handleStatusChange = async (id: string, status: EnquiryStatus) => {
    await updateAdminEnquiryStatus(token, id, status);
    await onRefresh();
  };

  const handleDelete = async (id: string) => {
    await deleteAdminEnquiry(token, id);
    await onRefresh();
  };

  return (
    <div className="bg-white rounded-2xl border border-black/6 overflow-hidden">
      {enquiries.length === 0 ? (
        <p className="p-8 text-sm text-[#64748B] text-center">No customer enquiries yet.</p>
      ) : (
        <div className="divide-y divide-black/6">
          {enquiries.map((enq) => (
            <div key={enq.id} className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
                  <span className="font-semibold text-[#EA580C] uppercase">{enq.type}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{formatShortDate(enq.createdAt)}</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {enq.carBrand} {enq.carModel} {enq.carYear}
                  </span>
                </div>
                <p className="text-sm font-semibold text-[#141619]">
                  {enq.customerName} — <span className="tabular-nums font-normal">{enq.phone}</span>
                </p>
                {enq.productName && (
                  <p className="text-xs font-medium text-[#141619]">Requested: {enq.productName}</p>
                )}
                {enq.message && <p className="text-xs text-[#475569]">{enq.message}</p>}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <select
                  value={enq.status}
                  onChange={(e) => handleStatusChange(enq.id, e.target.value as EnquiryStatus)}
                  aria-label={`Status for ${enq.customerName}`}
                  className="h-9 px-3 rounded-lg bg-[#F7F8FA] border border-black/8 text-xs font-medium capitalize"
                >
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => handleDelete(enq.id)}
                  aria-label="Delete enquiry"
                  className="w-9 h-9 rounded-lg bg-red-50 text-red-600 flex items-center justify-center cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

import { formatShortDate } from '../../lib/utils.ts';
import type { Enquiry } from '../../types/index.ts';

interface AdminDashboardTabProps {
  stats: {
    totalProducts: number;
    totalCategories: number;
    totalEnquiries: number;
    pendingEnquiries: number;
  };
  recentEnquiries: Enquiry[];
  onNavigateTab: (tab: 'products' | 'categories' | 'enquiries') => void;
}

export function AdminDashboardTab({
  stats,
  recentEnquiries,
  onNavigateTab,
}: AdminDashboardTabProps) {
  const cards = [
    { label: 'Total Products', value: stats.totalProducts, tab: 'products' as const },
    { label: 'Total Categories', value: stats.totalCategories, tab: 'categories' as const },
    { label: 'Total Enquiries', value: stats.totalEnquiries, tab: 'enquiries' as const },
    { label: 'New Enquiries', value: stats.pendingEnquiries, tab: 'enquiries' as const },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card) => (
          <button
            key={card.label}
            type="button"
            onClick={() => onNavigateTab(card.tab)}
            className="text-left bg-white rounded-2xl border border-black/6 p-5 hover:border-[#EA580C]/40 transition cursor-pointer"
          >
            <p className="text-xs text-[#64748B]">{card.label}</p>
            <p className="text-2xl font-semibold text-[#141619] mt-1 tabular-nums">{card.value}</p>
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-black/6 p-5 sm:p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold text-[#141619]">Recent Enquiries</h2>
          <button
            type="button"
            onClick={() => onNavigateTab('enquiries')}
            className="text-xs font-medium text-[#EA580C] cursor-pointer"
          >
            Manage All
          </button>
        </div>

        {recentEnquiries.length === 0 ? (
          <p className="text-sm text-[#64748B]">No enquiries received yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-black/6 text-[#64748B]">
                  <th className="py-2.5 pr-4 font-medium">Customer</th>
                  <th className="py-2.5 pr-4 font-medium">Vehicle</th>
                  <th className="py-2.5 pr-4 font-medium">Request</th>
                  <th className="py-2.5 pr-4 font-medium">Date</th>
                  <th className="py-2.5 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/5">
                {recentEnquiries.map((enq) => (
                  <tr key={enq.id}>
                    <td className="py-3 pr-4">
                      <p className="font-medium text-[#141619]">{enq.customerName}</p>
                      <p className="text-xs text-[#64748B] tabular-nums">{enq.phone}</p>
                    </td>
                    <td className="py-3 pr-4 text-[#475569]">
                      {enq.carBrand} {enq.carModel}
                    </td>
                    <td className="py-3 pr-4 text-[#141619] max-w-xs truncate">
                      {enq.productName || enq.type}
                    </td>
                    <td className="py-3 pr-4 text-xs text-[#64748B] tabular-nums">
                      {formatShortDate(enq.createdAt)}
                    </td>
                    <td className="py-3 capitalize font-medium text-[#EA580C]">{enq.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

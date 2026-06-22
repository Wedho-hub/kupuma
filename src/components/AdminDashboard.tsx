"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { Enquiry, EnquiryStatus } from "@/lib/enquiries";

const statusStyles: Record<EnquiryStatus, string> = {
  new: "bg-amber-100 text-amber-800 border-amber-200",
  contacted: "bg-blue-100 text-blue-800 border-blue-200",
  resolved: "bg-green-100 text-green-800 border-green-200",
};

type Filter = "all" | "urgent" | "general" | EnquiryStatus;

export default function AdminDashboard({ initialEnquiries }: { initialEnquiries: Enquiry[] }) {
  const router = useRouter();
  const [enquiries, setEnquiries] = useState(initialEnquiries);
  const [filter, setFilter] = useState<Filter>("all");
  const [loggingOut, setLoggingOut] = useState(false);

  const filtered = useMemo(() => {
    if (filter === "all") return enquiries;
    if (filter === "urgent" || filter === "general") return enquiries.filter((e) => e.kind === filter);
    return enquiries.filter((e) => e.status === filter);
  }, [enquiries, filter]);

  async function updateStatus(id: string, status: EnquiryStatus) {
    const res = await fetch(`/api/enquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      const { enquiry } = await res.json();
      setEnquiries((prev) => prev.map((e) => (e.id === id ? enquiry : e)));
    }
  }

  async function handleLogout() {
    setLoggingOut(true);
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  const filters: { key: Filter; label: string }[] = [
    { key: "all", label: "All" },
    { key: "urgent", label: "Urgent" },
    { key: "general", label: "General" },
    { key: "new", label: "New" },
    { key: "contacted", label: "Contacted" },
    { key: "resolved", label: "Resolved" },
  ];

  return (
    <div className="min-h-screen bg-cream pt-28 pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="font-serif text-3xl font-semibold text-deep">Enquiries</h1>
            <p className="text-ink/50 text-sm mt-1">{enquiries.length} total submissions</p>
          </div>
          <button
            onClick={handleLogout}
            disabled={loggingOut}
            className="self-start sm:self-auto border-2 border-deep text-deep hover:bg-deep hover:text-cream font-semibold px-5 py-2.5 rounded-full transition-colors text-sm"
          >
            {loggingOut ? "Signing out..." : "Sign Out"}
          </button>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                filter === f.key ? "bg-deep text-cream" : "bg-white text-ink/60 border border-deep/10 hover:border-gold"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <p className="text-ink/50 text-center py-16">No enquiries match this filter yet.</p>
        ) : (
          <div className="space-y-4">
            {filtered.map((enquiry) => (
              <div
                key={enquiry.id}
                className="bg-white border border-deep/10 rounded-2xl p-6 shadow-sm"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-serif text-lg font-semibold text-deep">{enquiry.name}</h3>
                      <span
                        className={`text-[11px] font-bold uppercase tracking-wide px-2.5 py-0.5 rounded-full ${
                          enquiry.kind === "urgent"
                            ? "bg-red-100 text-red-700 border border-red-200"
                            : "bg-deep/5 text-deep border border-deep/10"
                        }`}
                      >
                        {enquiry.kind}
                      </span>
                    </div>
                    <p className="text-sm text-ink/60">
                      {enquiry.service} {enquiry.location && `· ${enquiry.location}`}
                    </p>
                  </div>
                  <span className={`text-xs font-semibold uppercase px-3 py-1 rounded-full border ${statusStyles[enquiry.status]}`}>
                    {enquiry.status}
                  </span>
                </div>

                <p className="text-ink/70 text-sm mt-4 leading-relaxed">{enquiry.message}</p>

                <div className="flex flex-wrap items-center justify-between gap-4 mt-5 pt-4 border-t border-deep/8">
                  <div className="flex flex-wrap gap-4 text-sm text-ink/50">
                    <a href={`tel:${enquiry.phone}`} className="hover:text-gold transition-colors">
                      📞 {enquiry.phone}
                    </a>
                    <a href={`mailto:${enquiry.email}`} className="hover:text-gold transition-colors">
                      📧 {enquiry.email}
                    </a>
                    <span>{new Date(enquiry.createdAt).toLocaleString()}</span>
                  </div>
                  <div className="flex gap-2">
                    {(["new", "contacted", "resolved"] as EnquiryStatus[]).map((s) => (
                      <button
                        key={s}
                        onClick={() => updateStatus(enquiry.id, s)}
                        disabled={enquiry.status === s}
                        className={`text-xs font-semibold px-3 py-1.5 rounded-full border transition-colors ${
                          enquiry.status === s
                            ? "opacity-40 cursor-not-allowed border-deep/10"
                            : "border-deep/15 hover:border-gold hover:text-gold"
                        }`}
                      >
                        Mark {s}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

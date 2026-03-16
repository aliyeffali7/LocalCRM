"use client";

import { useState } from "react";
import { LeadFormDialog } from "@/components/LeadFormDialog";
import { DeleteLeadButton } from "@/components/DeleteLeadButton";
import {
  salesStatusLabels,
  salesPurposeLabels,
  salesStatusColors,
  salesPurposeColors,
  cn,
  formatAzDate,
} from "@/lib/utils";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface Lead {
  id: string;
  fullName: string;
  email: string | null;
  phone: string | null;
  company: string | null;
  companyNotes: string | null;
  location: string | null;
  coldMessageDraft: string | null;
  salesStatus: string;
  salesPurpose: string;
  meetingDate: Date | null;
  wonReason: string | null;
  lostReason: string | null;
  createdAt: Date;
}

interface LeadsTableProps {
  leads: Lead[];
  projectId: string;
}

const STATUS_VALUES = [
  "NEW", "CONTACTED", "FOLLOWED_UP", "REPLIED",
  "MEETING_BOOKED", "MEETING_DONE", "PROPOSAL_SENT",
  "NEGOTIATION", "CLOSED_WON", "CLOSED_LOST", "ON_HOLD",
];

const PURPOSE_VALUES = ["INVESTMENT", "SELL_SUBSCRIBE", "SELL_WEBSITE", "PARTNERSHIP"];

const DASH = <span className="text-gray-300">—</span>;

export function LeadsTable({ leads, projectId }: LeadsTableProps) {
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [purposeFilter, setPurposeFilter] = useState("ALL");

  const filtered = leads.filter((lead) => {
    const statusOk = statusFilter === "ALL" || lead.salesStatus === statusFilter;
    const purposeOk = purposeFilter === "ALL" || lead.salesPurpose === purposeFilter;
    return statusOk && purposeOk;
  });

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="flex flex-wrap gap-3 bg-white p-4 rounded-xl border border-gray-200">
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500 whitespace-nowrap">Status:</span>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-48 h-9">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ALL">Hamısı</SelectItem>
              {STATUS_VALUES.map((s) => (
                <SelectItem key={s} value={s}>{salesStatusLabels[s]}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500 whitespace-nowrap">Məqsəd:</span>
          <Select value={purposeFilter} onValueChange={setPurposeFilter}>
            <SelectTrigger className="w-44 h-9">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ALL">Hamısı</SelectItem>
              {PURPOSE_VALUES.map((p) => (
                <SelectItem key={p} value={p}>{salesPurposeLabels[p]}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="ml-auto flex items-center">
          <span className="text-sm text-gray-500">{filtered.length} lid tapıldı</span>
        </div>
      </div>

      {/* Table */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
          <div className="text-gray-400 text-4xl mb-3">📋</div>
          <p className="text-gray-500 font-medium">Heç bir lid tapılmadı</p>
          <p className="text-gray-400 text-sm mt-1">Filtrləri dəyişin və ya yeni lid əlavə edin</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="text-sm" style={{ minWidth: "1400px" }}>
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50 text-gray-600 font-medium text-xs uppercase tracking-wide">
                  <th className="text-left px-4 py-3 whitespace-nowrap sticky left-0 bg-gray-50 border-r border-gray-200 min-w-[180px]">Ad Soyad</th>
                  <th className="text-left px-4 py-3 whitespace-nowrap min-w-[180px]">E-poçt</th>
                  <th className="text-left px-4 py-3 whitespace-nowrap min-w-[150px]">Telefon</th>
                  <th className="text-left px-4 py-3 whitespace-nowrap min-w-[150px]">Şirkət</th>
                  <th className="text-left px-4 py-3 whitespace-nowrap min-w-[140px]">Məkan</th>
                  <th className="text-left px-4 py-3 whitespace-nowrap min-w-[200px]">Şirkət qeydləri</th>
                  <th className="text-left px-4 py-3 whitespace-nowrap min-w-[220px]">Soyuq mesaj</th>
                  <th className="text-left px-4 py-3 whitespace-nowrap min-w-[160px]">Status</th>
                  <th className="text-left px-4 py-3 whitespace-nowrap min-w-[140px]">Məqsəd</th>
                  <th className="text-left px-4 py-3 whitespace-nowrap min-w-[130px]">Görüş tarixi</th>
                  <th className="text-left px-4 py-3 whitespace-nowrap min-w-[180px]">Son səbəb</th>
                  <th className="text-left px-4 py-3 whitespace-nowrap min-w-[120px]">Tarix</th>
                  <th className="text-right px-4 py-3 whitespace-nowrap sticky right-0 bg-gray-50 border-l border-gray-200 min-w-[90px]">Əməliyyat</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtered.map((lead) => (
                  <tr key={lead.id} className="hover:bg-blue-50/40 transition-colors">
                    {/* Ad Soyad - sticky */}
                    <td className="px-4 py-3 sticky left-0 bg-white border-r border-gray-100">
                      <span className="font-medium text-gray-900 whitespace-nowrap">{lead.fullName}</span>
                    </td>

                    {/* E-poçt */}
                    <td className="px-4 py-3">
                      {lead.email ? (
                        <a href={`mailto:${lead.email}`} className="text-blue-600 hover:underline whitespace-nowrap">
                          {lead.email}
                        </a>
                      ) : DASH}
                    </td>

                    {/* Telefon */}
                    <td className="px-4 py-3">
                      {lead.phone ? (
                        <a href={`tel:${lead.phone}`} className="text-blue-600 hover:underline whitespace-nowrap">
                          {lead.phone}
                        </a>
                      ) : DASH}
                    </td>

                    {/* Şirkət */}
                    <td className="px-4 py-3">
                      {lead.company ? (
                        <span className="font-medium text-gray-700 whitespace-nowrap">{lead.company}</span>
                      ) : DASH}
                    </td>

                    {/* Məkan */}
                    <td className="px-4 py-3 whitespace-nowrap text-gray-600 text-xs">
                      {lead.location || DASH}
                    </td>

                    {/* Şirkət qeydləri */}
                    <td className="px-4 py-3 max-w-[200px]">
                      {lead.companyNotes ? (
                        <span className="text-gray-600 text-xs line-clamp-2" title={lead.companyNotes}>
                          {lead.companyNotes}
                        </span>
                      ) : DASH}
                    </td>

                    {/* Soyuq mesaj */}
                    <td className="px-4 py-3 max-w-[220px]">
                      {lead.coldMessageDraft ? (
                        <span className="text-gray-600 text-xs line-clamp-2" title={lead.coldMessageDraft}>
                          {lead.coldMessageDraft}
                        </span>
                      ) : DASH}
                    </td>

                    {/* Status */}
                    <td className="px-4 py-3">
                      <span className={cn(
                        "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border whitespace-nowrap",
                        salesStatusColors[lead.salesStatus]
                      )}>
                        {salesStatusLabels[lead.salesStatus]}
                      </span>
                    </td>

                    {/* Məqsəd */}
                    <td className="px-4 py-3">
                      <span className={cn(
                        "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border whitespace-nowrap",
                        salesPurposeColors[lead.salesPurpose]
                      )}>
                        {salesPurposeLabels[lead.salesPurpose]}
                      </span>
                    </td>

                    {/* Görüş tarixi */}
                    <td className="px-4 py-3 whitespace-nowrap text-gray-600 text-xs">
                      {lead.meetingDate ? formatAzDate(lead.meetingDate) : DASH}
                    </td>

                    {/* Son səbəb */}
                    <td className="px-4 py-3 max-w-[180px]">
                      {lead.salesStatus === "CLOSED_WON" && lead.wonReason ? (
                        <span className="text-green-700 text-xs line-clamp-2" title={lead.wonReason}>
                          {lead.wonReason}
                        </span>
                      ) : lead.salesStatus === "CLOSED_LOST" && lead.lostReason ? (
                        <span className="text-red-600 text-xs line-clamp-2" title={lead.lostReason}>
                          {lead.lostReason}
                        </span>
                      ) : DASH}
                    </td>

                    {/* Tarix */}
                    <td className="px-4 py-3 whitespace-nowrap text-gray-400 text-xs">
                      {formatAzDate(lead.createdAt)}
                    </td>

                    {/* Əməliyyatlar - sticky */}
                    <td className="px-4 py-3 sticky right-0 bg-white border-l border-gray-100">
                      <div className="flex items-center justify-end gap-1">
                        <LeadFormDialog projectId={projectId} lead={lead} mode="edit" />
                        <DeleteLeadButton leadId={lead.id} projectId={projectId} leadName={lead.fullName} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

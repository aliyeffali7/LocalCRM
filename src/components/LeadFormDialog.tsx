"use client";

import { useState, useRef } from "react";
import { createLead, updateLead } from "@/app/actions";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, Pencil } from "lucide-react";
import { salesStatusLabels, salesPurposeLabels } from "@/lib/utils";

const STATUS_VALUES = [
  "NEW",
  "CONTACTED",
  "FOLLOWED_UP",
  "REPLIED",
  "MEETING_BOOKED",
  "MEETING_DONE",
  "PROPOSAL_SENT",
  "NEGOTIATION",
  "CLOSED_WON",
  "CLOSED_LOST",
  "ON_HOLD",
];

const PURPOSE_VALUES = [
  "INVESTMENT",
  "SELL_SUBSCRIBE",
  "SELL_WEBSITE",
  "PARTNERSHIP",
];

interface Lead {
  id: string;
  fullName: string;
  email: string | null;
  phone: string | null;
  company: string | null;
  companyNotes: string | null;
  coldMessageDraft: string | null;
  location: string | null;
  salesStatus: string;
  salesPurpose: string;
  meetingDate: Date | null;
  wonReason: string | null;
  lostReason: string | null;
}

interface LeadFormDialogProps {
  projectId: string;
  lead?: Lead;
  mode: "create" | "edit";
}

export function LeadFormDialog({ projectId, lead, mode }: LeadFormDialogProps) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [salesStatus, setSalesStatus] = useState(
    lead?.salesStatus || "NEW"
  );
  const [salesPurpose, setSalesPurpose] = useState(
    lead?.salesPurpose || "SELL_SUBSCRIBE"
  );
  const formRef = useRef<HTMLFormElement>(null);

  const meetingDateValue = lead?.meetingDate
    ? new Date(lead.meetingDate).toISOString().slice(0, 16)
    : "";

  async function handleSubmit(formData: FormData) {
    formData.set("salesStatus", salesStatus);
    formData.set("salesPurpose", salesPurpose);
    setLoading(true);
    setError(null);
    try {
      if (mode === "create") {
        await createLead(projectId, formData);
      } else if (lead) {
        await updateLead(lead.id, projectId, formData);
      }
      setOpen(false);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Xəta baş verdi");
    } finally {
      setLoading(false);
    }
  }

  const handleOpenChange = (val: boolean) => {
    setOpen(val);
    if (val) {
      setSalesStatus(lead?.salesStatus || "NEW");
      setSalesPurpose(lead?.salesPurpose || "SELL_SUBSCRIBE");
      setError(null);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        {mode === "create" ? (
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Yeni Lid
          </Button>
        ) : (
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <Pencil className="h-4 w-4" />
            <span className="sr-only">Düzəliş et</span>
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {mode === "create" ? "Yeni Lid Əlavə Et" : "Lidi Düzəlt"}
          </DialogTitle>
        </DialogHeader>
        <form ref={formRef} action={handleSubmit} className="space-y-4 mt-2">
          {/* Row 1: Full name */}
          <div className="space-y-2">
            <Label htmlFor="fullName">Ad Soyad *</Label>
            <Input
              id="fullName"
              name="fullName"
              defaultValue={lead?.fullName || ""}
              placeholder="Ad və soyadı daxil edin"
              required
            />
          </div>

          {/* Row 2: Email + Phone */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="email">E-poçt</Label>
              <Input
                id="email"
                name="email"
                type="email"
                defaultValue={lead?.email || ""}
                placeholder="email@example.com"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Telefon</Label>
              <Input
                id="phone"
                name="phone"
                type="tel"
                defaultValue={lead?.phone || ""}
                placeholder="+994 50 000 00 00"
              />
            </div>
          </div>

          {/* Row 3: Company */}
          <div className="space-y-2">
            <Label htmlFor="company">Şirkət</Label>
            <Input
              id="company"
              name="company"
              defaultValue={lead?.company || ""}
              placeholder="Şirkətin adı"
            />
          </div>

          {/* Row 3b: Location */}
          <div className="space-y-2">
            <Label htmlFor="location">Yer / Məkan</Label>
            <Input
              id="location"
              name="location"
              defaultValue={lead?.location || ""}
              placeholder="Şəhər, ölkə və ya ünvan"
            />
          </div>

          {/* Row 4: Company Notes */}
          <div className="space-y-2">
            <Label htmlFor="companyNotes">Şirkət haqqında qeydlər</Label>
            <Textarea
              id="companyNotes"
              name="companyNotes"
              defaultValue={lead?.companyNotes || ""}
              placeholder="Şirkət haqqında əlavə məlumat..."
              rows={2}
            />
          </div>

          {/* Row 5: Cold message draft */}
          <div className="space-y-2">
            <Label htmlFor="coldMessageDraft">Soyuq mesaj qaralama</Label>
            <Textarea
              id="coldMessageDraft"
              name="coldMessageDraft"
              defaultValue={lead?.coldMessageDraft || ""}
              placeholder="Göndəriləcək soyuq mesajın qaralamasi..."
              rows={3}
            />
          </div>

          {/* Row 6: Status + Purpose */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Satış statusu</Label>
              <Select value={salesStatus} onValueChange={setSalesStatus}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {STATUS_VALUES.map((s) => (
                    <SelectItem key={s} value={s}>
                      {salesStatusLabels[s]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Satış məqsədi</Label>
              <Select value={salesPurpose} onValueChange={setSalesPurpose}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {PURPOSE_VALUES.map((p) => (
                    <SelectItem key={p} value={p}>
                      {salesPurposeLabels[p]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Row 7: Meeting date */}
          <div className="space-y-2">
            <Label htmlFor="meetingDate">Görüş tarixi</Label>
            <Input
              id="meetingDate"
              name="meetingDate"
              type="datetime-local"
              defaultValue={meetingDateValue}
            />
          </div>

          {/* Row 8: Won reason (only for CLOSED_WON) */}
          {salesStatus === "CLOSED_WON" && (
            <div className="space-y-2">
              <Label htmlFor="wonReason">Niyə qalib gəldiniz?</Label>
              <Textarea
                id="wonReason"
                name="wonReason"
                defaultValue={lead?.wonReason || ""}
                placeholder="Müqaviləni bağlamağa nə kömək etdi..."
                rows={2}
              />
            </div>
          )}

          {/* Row 9: Lost reason (only for CLOSED_LOST) */}
          {salesStatus === "CLOSED_LOST" && (
            <div className="space-y-2">
              <Label htmlFor="lostReason">Niyə itirdiniz?</Label>
              <Textarea
                id="lostReason"
                name="lostReason"
                defaultValue={lead?.lostReason || ""}
                placeholder="Müqaviləni itirməyin səbəbi..."
                rows={2}
              />
            </div>
          )}

          {error && (
            <p className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded-md">
              {error}
            </p>
          )}

          <DialogFooter className="gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
            >
              Ləğv et
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "Saxlanılır..." : "Saxla"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

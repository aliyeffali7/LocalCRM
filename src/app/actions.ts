"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

// ─── PROJECT ACTIONS ──────────────────────────────────────────────────────────

export async function getProjects() {
  return await prisma.project.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      _count: {
        select: { leads: true },
      },
    },
  });
}

export async function getProject(id: string) {
  return await prisma.project.findUnique({
    where: { id },
    include: {
      _count: { select: { leads: true } },
    },
  });
}

export async function createProject(formData: FormData) {
  const name = formData.get("name") as string;
  const description = formData.get("description") as string;

  if (!name?.trim()) throw new Error("Project name is required");

  await prisma.project.create({
    data: {
      name: name.trim(),
      description: description?.trim() || null,
    },
  });

  revalidatePath("/");
}

export async function updateProject(id: string, formData: FormData) {
  const name = formData.get("name") as string;
  const description = formData.get("description") as string;

  if (!name?.trim()) throw new Error("Project name is required");

  await prisma.project.update({
    where: { id },
    data: {
      name: name.trim(),
      description: description?.trim() || null,
    },
  });

  revalidatePath("/");
  revalidatePath(`/projects/${id}`);
}

export async function deleteProject(id: string) {
  await prisma.project.delete({ where: { id } });
  revalidatePath("/");
}

// ─── LEAD ACTIONS ─────────────────────────────────────────────────────────────

export async function getLeads(
  projectId: string,
  filters?: { status?: string; purpose?: string }
) {
  return await prisma.lead.findMany({
    where: {
      projectId,
      ...(filters?.status ? { salesStatus: filters.status } : {}),
      ...(filters?.purpose ? { salesPurpose: filters.purpose } : {}),
    },
    orderBy: { createdAt: "desc" },
  });
}

export async function createLead(projectId: string, formData: FormData) {
  const fullName = formData.get("fullName") as string;
  const email = formData.get("email") as string;
  const phone = formData.get("phone") as string;
  const company = formData.get("company") as string;
  const companyNotes = formData.get("companyNotes") as string;
  const coldMessageDraft = formData.get("coldMessageDraft") as string;
  const location = formData.get("location") as string;
  const salesStatus = (formData.get("salesStatus") as string) || "NEW";
  const salesPurpose =
    (formData.get("salesPurpose") as string) || "SELL_SUBSCRIBE";
  const meetingDateStr = formData.get("meetingDate") as string;
  const wonReason = formData.get("wonReason") as string;
  const lostReason = formData.get("lostReason") as string;

  if (!fullName?.trim()) throw new Error("Full name is required");

  await prisma.lead.create({
    data: {
      projectId,
      fullName: fullName.trim(),
      email: email?.trim() || null,
      phone: phone?.trim() || null,
      company: company?.trim() || null,
      companyNotes: companyNotes?.trim() || null,
      coldMessageDraft: coldMessageDraft?.trim() || null,
      location: location?.trim() || null,
      salesStatus,
      salesPurpose,
      meetingDate: meetingDateStr ? new Date(meetingDateStr) : null,
      wonReason: wonReason?.trim() || null,
      lostReason: lostReason?.trim() || null,
    },
  });

  revalidatePath(`/projects/${projectId}`);
}

export async function updateLead(
  leadId: string,
  projectId: string,
  formData: FormData
) {
  const fullName = formData.get("fullName") as string;
  const email = formData.get("email") as string;
  const phone = formData.get("phone") as string;
  const company = formData.get("company") as string;
  const companyNotes = formData.get("companyNotes") as string;
  const coldMessageDraft = formData.get("coldMessageDraft") as string;
  const location = formData.get("location") as string;
  const salesStatus = (formData.get("salesStatus") as string) || "NEW";
  const salesPurpose =
    (formData.get("salesPurpose") as string) || "SELL_SUBSCRIBE";
  const meetingDateStr = formData.get("meetingDate") as string;
  const wonReason = formData.get("wonReason") as string;
  const lostReason = formData.get("lostReason") as string;

  if (!fullName?.trim()) throw new Error("Full name is required");

  await prisma.lead.update({
    where: { id: leadId },
    data: {
      fullName: fullName.trim(),
      email: email?.trim() || null,
      phone: phone?.trim() || null,
      company: company?.trim() || null,
      companyNotes: companyNotes?.trim() || null,
      coldMessageDraft: coldMessageDraft?.trim() || null,
      location: location?.trim() || null,
      salesStatus,
      salesPurpose,
      meetingDate: meetingDateStr ? new Date(meetingDateStr) : null,
      wonReason: wonReason?.trim() || null,
      lostReason: lostReason?.trim() || null,
    },
  });

  revalidatePath(`/projects/${projectId}`);
}

export async function deleteLead(leadId: string, projectId: string) {
  await prisma.lead.delete({ where: { id: leadId } });
  revalidatePath(`/projects/${projectId}`);
}

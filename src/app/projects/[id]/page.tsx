import { notFound } from "next/navigation";
import { getProject, getLeads } from "@/app/actions";
import { LeadFormDialog } from "@/components/LeadFormDialog";
import { LeadsTable } from "@/components/LeadsTable";
import { ChevronLeft, Users } from "lucide-react";
import Link from "next/link";

export const dynamic = "force-dynamic";

interface PageProps {
  params: { id: string };
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

const avatarColors = [
  "bg-blue-500",
  "bg-purple-500",
  "bg-green-500",
  "bg-orange-500",
  "bg-pink-500",
  "bg-teal-500",
  "bg-indigo-500",
  "bg-red-500",
];

function getColorForName(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return avatarColors[Math.abs(hash) % avatarColors.length];
}

export default async function ProjectPage({ params }: PageProps) {
  const [project, leads] = await Promise.all([
    getProject(params.id),
    getLeads(params.id),
  ]);

  if (!project) {
    notFound();
  }

  const initials = getInitials(project.name);
  const color = getColorForName(project.name);

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-500">
        <Link
          href="/"
          className="flex items-center gap-1 hover:text-gray-900 transition-colors"
        >
          <ChevronLeft className="h-4 w-4" />
          Layihələr
        </Link>
        <span>/</span>
        <span className="text-gray-900 font-medium">{project.name}</span>
      </div>

      {/* Project header */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <div
              className={`w-16 h-16 rounded-xl ${color} flex items-center justify-center flex-shrink-0`}
            >
              <span className="text-white font-bold text-xl">{initials}</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                {project.name}
              </h1>
              {project.description && (
                <p className="text-gray-500 mt-1">{project.description}</p>
              )}
              <div className="flex items-center gap-1.5 mt-2 text-gray-500">
                <Users className="h-4 w-4" />
                <span className="text-sm">
                  {project._count.leads} lid
                </span>
              </div>
            </div>
          </div>
          <LeadFormDialog projectId={project.id} mode="create" />
        </div>
      </div>

      {/* Leads section */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Lidlər
        </h2>
        <LeadsTable leads={leads} projectId={project.id} />
      </div>
    </div>
  );
}

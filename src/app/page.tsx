import { getProjects } from "@/app/actions";
import { CreateProjectDialog } from "@/components/CreateProjectDialog";
import { ProjectCard } from "@/components/ProjectCard";
import { FolderOpen } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const projects = await getProjects();

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Layihələr</h1>
          <p className="text-gray-500 mt-1">
            {projects.length > 0
              ? `${projects.length} aktiv layihə`
              : "Hələ heç bir layihə yoxdur"}
          </p>
        </div>
        <CreateProjectDialog />
      </div>

      {/* Project grid */}
      {projects.length === 0 ? (
        <div className="flex flex-col items-center justify-center bg-white rounded-2xl border border-dashed border-gray-300 py-24 px-6 text-center">
          <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-4">
            <FolderOpen className="h-8 w-8 text-blue-400" />
          </div>
          <h3 className="text-gray-700 font-semibold text-lg">
            Hələ heç bir layihə yoxdur
          </h3>
          <p className="text-gray-400 text-sm mt-2 max-w-sm">
            İlk layihənizi yaratmaq üçün &ldquo;Yeni Layihə&rdquo; düyməsini
            basın
          </p>
          <div className="mt-6">
            <CreateProjectDialog />
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}

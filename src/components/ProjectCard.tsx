"use client";

import Link from "next/link";
import { Users, Calendar } from "lucide-react";
import { formatAzDate } from "@/lib/utils";

interface ProjectCardProps {
  project: {
    id: string;
    name: string;
    description: string | null;
    createdAt: Date;
    _count: { leads: number };
  };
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

export function ProjectCard({ project }: ProjectCardProps) {
  const initials = getInitials(project.name);
  const color = getColorForName(project.name);
  const formattedDate = formatAzDate(project.createdAt, true);

  return (
    <Link href={`/projects/${project.id}`}>
      <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md hover:border-blue-300 transition-all duration-200 cursor-pointer group">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0">
            <div
              className={`w-14 h-14 rounded-xl ${color} flex items-center justify-center`}
            >
              <span className="text-white font-bold text-lg">{initials}</span>
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-gray-900 text-lg group-hover:text-blue-600 transition-colors truncate">
              {project.name}
            </h3>
            {project.description && (
              <p className="text-gray-500 text-sm mt-1 line-clamp-2">
                {project.description}
              </p>
            )}
          </div>
        </div>
        <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-gray-600">
            <Users className="h-4 w-4" />
            <span className="text-sm font-medium">
              {project._count.leads} lid
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-gray-400">
            <Calendar className="h-3.5 w-3.5" />
            <span className="text-xs">{formattedDate}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}

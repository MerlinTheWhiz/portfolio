"use client";

import Image from "next/image";
import { useTheme } from "next-themes";
import { getProjectImage, Project } from "@/lib/projects";

type ProjectScreenshotProps = {
  project: Project;
  alt: string;
  className?: string;
};

export default function ProjectScreenshot({
  project,
  alt,
  className,
}: ProjectScreenshotProps) {
  const { theme, systemTheme } = useTheme();
  const currentTheme = theme === "system" ? systemTheme : theme;
  const isDark = currentTheme === "dark";

  return (
    <Image
      src={getProjectImage(project, isDark)}
      alt={alt}
      className={className}
    />
  );
}

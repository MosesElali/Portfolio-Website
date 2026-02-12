import Card from "@/components/ui/Card";
import GitHubIcon from "@/components/ui/GitHubIcon";
import SectionHeader from "@/components/ui/SectionHeader";
import { projects } from "@/lib/data";

export default function ProjectsSection() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
      <SectionHeader title="Projects" />

      <div className="space-y-6">
        {projects.map((project, index) => (
          <Card key={index}>
            <div className="flex items-start gap-4">
              <div className="w-2 h-2 mt-2 rounded-full bg-cyan-400"></div>
              <div className="flex-1">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-2xl font-semibold text-cyan-300">
                    {project.title}
                  </h3>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-400 hover:text-cyan-400 transition-colors"
                    title="View on GitHub"
                  >
                    <GitHubIcon />
                  </a>
                </div>
                <p className="text-slate-300 leading-relaxed mb-4">
                  {project.description}
                </p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

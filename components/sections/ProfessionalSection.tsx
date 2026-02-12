import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import SectionHeader from "@/components/ui/SectionHeader";
import { professionalExperience } from "@/lib/data";

export default function ProfessionalSection() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
      <SectionHeader title="Professional Experience" />

      <div className="space-y-6">
        {professionalExperience.map((exp, index) => (
          <Card key={index}>
            <div className="flex items-start gap-4">
              <div className="w-2 h-2 mt-2 rounded-full bg-cyan-400"></div>
              <div className="flex-1">
                <h3 className="text-2xl font-semibold text-cyan-300 mb-2">
                  {exp.title}
                </h3>
                <p className="text-lg text-slate-300 mb-2">
                  {exp.company} · {exp.type}
                </p>
                <div className="flex flex-wrap gap-3 mb-4 text-slate-400 text-sm">
                  <span className="font-mono">📅 {exp.period}</span>
                  <span>•</span>
                  <span>📍 {exp.location}</span>
                </div>

                <p className="text-slate-300 mb-4 leading-relaxed">
                  {exp.description}
                </p>

                <div className="space-y-2 text-slate-300">
                  {exp.responsibilities.map((resp, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <span className="text-cyan-400 mt-1">▹</span>
                      <p>{resp}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {exp.technologies.map((tech, idx) => (
                    <Badge key={idx}>{tech}</Badge>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

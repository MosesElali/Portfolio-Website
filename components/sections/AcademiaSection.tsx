import Card from "@/components/ui/Card";
import SectionHeader from "@/components/ui/SectionHeader";
import { education } from "@/lib/data";

export default function AcademiaSection() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
      <SectionHeader title="Academia" />

      <div className="space-y-6">
        {education.map((edu, index) => (
          <Card key={index}>
            <div className="flex items-start gap-4">
              <div className="w-2 h-2 mt-2 rounded-full bg-cyan-400"></div>
              <div className="flex-1">
                <h3 className="text-2xl font-semibold text-cyan-300 mb-3">
                  {edu.degree}
                </h3>
                <div className="space-y-2 text-slate-300">
                  {edu.major && (
                    <p className="text-lg">
                      <span className="text-cyan-400 font-mono">Major:</span> {edu.major}
                    </p>
                  )}
                  <p className="text-lg">
                    <span className="text-cyan-400 font-mono">University:</span> {edu.university}
                  </p>
                  <p className="text-slate-400">
                    <span className="font-mono">📅</span> {edu.period}
                  </p>
                </div>
              </div>
            </div>
          </Card>
        ))}

        <div className="mt-8">
          <Card>
            <div className="flex items-start gap-4">
              <div className="w-2 h-2 mt-2 rounded-full bg-cyan-400"></div>
              <div className="flex-1">
                <h3 className="text-2xl font-semibold text-cyan-300 mb-3">
                  Engineering Capstone
                </h3>
                <p className="text-slate-400">Content coming soon...</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

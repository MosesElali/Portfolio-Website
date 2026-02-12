import Card from "@/components/ui/Card";
import SectionHeader from "@/components/ui/SectionHeader";

export default function AboutSection() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
      <SectionHeader title="About Me" />
      <Card>
        <div className="flex items-start gap-4 mb-6">
          <div className="w-2 h-2 mt-2 rounded-full bg-cyan-400"></div>
          <div className="flex-1">
            <h3 className="text-2xl font-semibold text-cyan-300 mb-4">Moses Elali</h3>
            <div className="space-y-4 text-slate-300 text-lg leading-relaxed">
              <p>
                A final-year university student passionate about software development. My
                journey into engineering started with a curiosity about how technology works
                behind the scenes, and that curiosity grew into a strong desire to build
                efficient, reliable software.
              </p>
              <p>
                My goal is to become highly skilled in programming, not just to write great
                code, but to reach a level where I can teach others and share what I&apos;ve
                learned. I believe that knowledge grows when it&apos;s shared, and I want to
                help others discover the same excitement I feel when solving problems
                through code.
              </p>
              <p>
                This portfolio reflects my progress so far and my commitment to continuous
                learning and improvement.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-cyan-500/20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-slate-900/50 p-4 rounded-lg border border-cyan-500/20">
              <div className="text-cyan-400 font-mono text-sm mb-2">💻 Focus</div>
              <div className="text-slate-300">Software Development</div>
            </div>
            <div className="bg-slate-900/50 p-4 rounded-lg border border-cyan-500/20">
              <div className="text-cyan-400 font-mono text-sm mb-2">🎯 Mission</div>
              <div className="text-slate-300">Learn & Teach</div>
            </div>
            <div className="bg-slate-900/50 p-4 rounded-lg border border-cyan-500/20">
              <div className="text-cyan-400 font-mono text-sm mb-2">📚 Status</div>
              <div className="text-slate-300">Final Year Student</div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}

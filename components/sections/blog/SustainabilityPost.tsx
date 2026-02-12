"use client";

interface BlogPostProps {
  onBackClick: () => void;
}

export default function SustainabilityPost({ onBackClick }: BlogPostProps) {
  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
      <button
        onClick={onBackClick}
        className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 mb-8 font-mono"
      >
        ← Back to Blog
      </button>
      <article className="bg-slate-800/50 border border-cyan-500/30 rounded-lg p-8 md:p-12">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-2 h-2 rounded-full bg-cyan-400"></div>
            <span className="text-cyan-400 font-mono text-sm">Reflection</span>
          </div>
          <h1 className="text-4xl font-bold text-cyan-300 mb-4">
            Principles of Sustainability to Create Viable Systems
          </h1>
          <div className="flex items-center gap-4 text-sm text-slate-400">
            <span>📖 5 min read</span>
            <span>•</span>
            <span>Software Engineering</span>
          </div>
        </div>

        <div className="prose prose-invert prose-lg max-w-none">
          <div className="space-y-6 text-slate-300 leading-relaxed">
            <p>
              During my internship at Safita Home Automation Pty, a startup working on smart
              home solutions, I spent most of my time building software for things like
              automated blinds, lights, and security systems. I worked on the website using
              React and Tailwind CSS, wrote JavaScript functions, set up SMTP for email
              services, configured databases with Supabase, and even used Java for the core
              program. At first, I felt pretty confident because the tasks were clear and
              matched what I already knew.
            </p>

            <p>
              But as I got deeper into the work, I started thinking about sustainability and
              how it fits into what we were building. Honestly, I assumed home automation was
              automatically sustainable because it helps save energy, right? Turns out,
              that&apos;s not the whole story. When I looked closer, I realised we
              weren&apos;t really thinking about sustainability at all. For example, using
              Supabase for the database made me wonder about the energy footprint of cloud
              services and how much power is used to store and process all that data? Were we
              doing anything to keep it efficient? Probably not. That bothered me because the
              system worked fine, but was it really sustainable in the long run?
            </p>

            <p>
              I also realised my idea of sustainability was way too narrow. I thought it was
              just about saving electricity, but there&apos;s more to it like reducing
              unnecessary data transfers, making sure systems don&apos;t overload servers, and
              even thinking about how long the tech will last before it becomes obsolete. It
              hit me that if we don&apos;t design with these things in mind, we&apos;re just
              creating short term solutions that could waste resources later.
            </p>

            <p>
              The hardest part was trying to justify our design choices. I couldn&apos;t
              honestly say we were building something that was resource-efficient or adaptable
              over time. That&apos;s when I understood that sustainability isn&apos;t
              something you tack on at the end, it has to be part of the design from the
              start. So, I did some research on sustainable software engineering and learned
              about things like query optimisation and data minimisation. Simple changes like
              reducing unnecessary database calls can actually lower energy use and make
              systems more efficient.
            </p>

            <p>
              For me, that means asking questions about energy impact, lifecycle, and even
              user habits before writing a single line of code. That&apos;s how I see creating
              systems that are not just functional, but truly viable.
            </p>

            <div className="my-8 p-6 bg-cyan-500/10 border border-cyan-500/30 rounded-lg">
              <p className="text-cyan-300 font-semibold mb-2">Key Takeaway</p>
              <p className="text-slate-300">
                This experience taught me that sustainability is a core principle, not an
                extra feature. In the future, I want to make sure I think about these things
                early just like how to design systems that use resources wisely, last
                longer, and don&apos;t create unnecessary waste.
              </p>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}

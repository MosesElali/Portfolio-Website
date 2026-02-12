"use client";

interface BlogPostProps {
  onBackClick: () => void;
}

export default function InterculturalPost({ onBackClick }: BlogPostProps) {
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
            Professional Practice within Intercultural and Global Contexts
          </h1>
          <div className="flex items-center gap-4 text-sm text-slate-400">
            <span>📖 4 min read</span>
            <span>•</span>
            <span>Teamwork & Culture</span>
          </div>
        </div>

        <div className="prose prose-invert prose-lg max-w-none">
          <div className="space-y-6 text-slate-300 leading-relaxed">
            <p>
              In my Introduction to Software Development class, we had a group project where
              we had to build a small web app using Java. At first, I thought it would be
              simple because everyone seemed keen and we divided the tasks quickly. I was
              responsible for some backend logic and helping with integration, and I felt
              confident because the technical requirements seemed clear.
            </p>

            <p>
              I felt pretty good at the start, but that changed once we began working
              together. Meetings felt awkward because some people were really quiet while
              others were very direct. I wasn&apos;t sure how to make sure everyone was
              comfortable contributing, and that made me uneasy. I started worrying that the
              project might suffer if we couldn&apos;t communicate well.
            </p>

            <p>
              I believed that good teamwork just meant being friendly and respectful. But I
              realised that my idea of collaboration was shaped by my own expectations. I like
              open debate and quick decisions, and I assumed silence meant people weren&apos;t
              interested. That wasn&apos;t true at all. Some people just didn&apos;t want to
              interrupt or disagree openly.
            </p>

            <p>
              The real problem showed up when tasks overlapped, and one feature was delayed
              because two people misunderstood their responsibilities. Neither wanted to ask
              for clarification because they didn&apos;t want to seem pushy. That made me
              realise that relying on casual communication wasn&apos;t enough for a diverse
              team.
            </p>

            <p>
              To understand this better, I looked into intercultural communication and learned
              about high context and low context styles. Some people prefer clear, written
              instructions, while others rely on shared understanding and avoid direct
              disagreement. This helped me see that the issue wasn&apos;t about effort, it was
              about different norms and comfort levels.
            </p>

            <p>
              I believe that creating an environment where everyone feels comfortable is just
              as important as writing good code.
            </p>
            <div className="my-8 p-6 bg-cyan-500/10 border border-cyan-500/30 rounded-lg">
              <p className="text-cyan-300 font-semibold mb-2">Key Takeaway</p>
              <p className="text-slate-300">
                This experience taught me that teamwork in diverse settings needs more than
                technical skills it needs cultural awareness and structure. In the future,
                I&apos;ll make sure to confirm tasks in writing, check in with quieter team
                members, and adapt my communication style so everyone feels included.
              </p>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}

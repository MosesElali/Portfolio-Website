export default function CodeBlock() {
  return (
    <div className="bg-slate-800/50 border border-cyan-500/30 rounded-lg p-6 max-w-2xl w-full text-left font-mono text-sm">
      <div className="flex items-center gap-2 mb-4 text-slate-500">
        <div className="w-3 h-3 rounded-full bg-red-500"></div>
        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
        <div className="w-3 h-3 rounded-full bg-green-500"></div>
      </div>
      <div className="space-y-2 text-slate-300">
        <div>
          <span className="text-purple-400">const</span>{" "}
          <span className="text-cyan-400">engineer</span> ={" "}
          <span className="text-yellow-300">{"{"}</span>
        </div>
        <div className="pl-4">
          <span className="text-blue-400">passion</span>:{" "}
          <span className="text-green-400">&apos;Software Development&apos;</span>,
        </div>
        <div className="pl-4">
          <span className="text-blue-400">mission</span>:{" "}
          <span className="text-green-400">&apos;Building the future&apos;</span>,
        </div>
        <div className="pl-4">
          <span className="text-blue-400">status</span>:{" "}
          <span className="text-green-400">&apos;Ready to innovate&apos;</span>
        </div>
        <div>
          <span className="text-yellow-300">{"}"}</span>;
        </div>
      </div>
    </div>
  );
}

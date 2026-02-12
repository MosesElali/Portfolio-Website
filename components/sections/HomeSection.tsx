import CodeBlock from "@/components/ui/CodeBlock";

export default function HomeSection() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <div className="flex flex-col items-center justify-center min-h-[70vh] text-center">
        <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
          Building a Software Future
        </h1>

        <p className="text-xl md:text-2xl text-slate-300 mb-12 max-w-2xl font-light">
          Discover my journey as a software engineer
        </p>

        <CodeBlock />
      </div>
    </div>
  );
}

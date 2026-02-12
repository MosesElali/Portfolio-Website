interface SectionHeaderProps {
  title: string;
}

export default function SectionHeader({ title }: SectionHeaderProps) {
  return (
    <h2 className="text-4xl font-bold text-cyan-400 mb-8 font-mono">{title}</h2>
  );
}

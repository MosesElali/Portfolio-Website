import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
}

export default function Card({ children, className = "" }: CardProps) {
  return (
    <div
      className={`bg-slate-800/50 border border-cyan-500/30 rounded-lg p-8 ${className}`}
    >
      {children}
    </div>
  );
}

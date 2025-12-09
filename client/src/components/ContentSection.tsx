import { ReactNode } from "react";

interface ContentSectionProps {
  title: string;
  children: ReactNode;
  className?: string;
}

export default function ContentSection({ title, children, className = "" }: ContentSectionProps) {
  return (
    <section className={`py-16 md:py-24 ${className}`} data-testid={`section-${title.toLowerCase().replace(/\s/g, '-')}`}>
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">{title}</h2>
        {children}
      </div>
    </section>
  );
}

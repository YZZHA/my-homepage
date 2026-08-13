import { ArrowUpRight } from 'lucide-react';
import type { Work } from '@/data/works';

interface WorkCardProps {
  work: Work;
  onView: (work: Work) => void;
}

export default function WorkCard({ work, onView }: WorkCardProps) {
  return (
    <button
      type="button"
      onClick={() => onView(work)}
      className="group w-full text-left p-5 rounded-xl bg-card/50 border border-border/50 hover:border-primary/30 hover:bg-card/80 transition-all duration-300 cursor-pointer"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <span className="inline-flex items-center text-[11px] font-medium px-2 py-0.5 rounded-full bg-primary/5 text-primary border border-primary/20">
            {work.category}
          </span>
          <h3 className="text-base font-bold text-foreground mt-2 leading-snug">{work.title}</h3>
        </div>
        <div className="shrink-0 mt-1 w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
          <ArrowUpRight className="w-4 h-4 text-primary" />
        </div>
      </div>
      <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">{work.tagline}</p>
      <div className="flex flex-wrap gap-1.5 mt-3">
        {work.techStack.slice(0, 6).map((tech) => (
          <span
            key={tech}
            className="text-[11px] px-2 py-0.5 rounded-md bg-muted text-muted-foreground"
          >
            {tech}
          </span>
        ))}
        {work.techStack.length > 6 && (
          <span className="text-[11px] px-2 py-0.5 text-muted-foreground">
            +{work.techStack.length - 6}
          </span>
        )}
      </div>
    </button>
  );
}

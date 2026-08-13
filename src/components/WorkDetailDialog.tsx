import { Github, CheckCircle2, ArrowUpRight } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import type { Work } from '@/data/works';

interface WorkDetailDialogProps {
  work: Work | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function WorkDetailDialog({ work, open, onOpenChange }: WorkDetailDialogProps) {
  if (!work) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-2 mb-2">
            <span className="inline-flex items-center text-[11px] font-medium px-2 py-0.5 rounded-full bg-primary/5 text-primary border border-primary/20">
              {work.category}
            </span>
          </div>
          <DialogTitle className="text-xl font-bold text-foreground text-left">
            {work.title}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          <div>
            <p className="text-sm font-medium text-primary leading-relaxed">{work.tagline}</p>
            <p className="text-sm text-muted-foreground leading-relaxed mt-2">{work.description}</p>
          </div>

          {/* 技术栈 */}
          <div>
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2.5">
              技术栈
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {work.techStack.map((tech) => (
                <span
                  key={tech}
                  className="text-xs px-2.5 py-1 rounded-md bg-muted text-foreground"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* 核心亮点 */}
          <div>
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2.5">
              核心亮点
            </h4>
            <div className="space-y-3">
              {work.highlights.map((h) => (
                <div
                  key={h.title}
                  className="flex items-start gap-3 p-3.5 rounded-lg bg-card/50 border border-border/50"
                >
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-foreground">{h.title}</p>
                    <p className="text-xs text-muted-foreground leading-relaxed mt-0.5">
                      {h.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 量化成果 */}
          <div>
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2.5">
              量化成果
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {work.metrics.map((m) => (
                <div
                  key={m.label}
                  className="p-3 rounded-lg bg-primary/5 border border-primary/15 text-center"
                >
                  <p className="text-lg font-bold text-primary">{m.value}</p>
                  <p className="text-[11px] text-muted-foreground mt-0.5 leading-tight">
                    {m.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* GitHub 链接 */}
          <a
            href={work.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
          >
            <Github className="w-4 h-4" />
            查看 GitHub 源码
            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>
      </DialogContent>
    </Dialog>
  );
}

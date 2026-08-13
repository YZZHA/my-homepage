import { useState } from 'react';
import { GraduationCap, Briefcase, Heart, Gamepad2, Circle, MessageCircle, ArrowRight, Sparkles } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import ChatSection from '@/components/ChatSection';
import WorkCard from '@/components/WorkCard';
import WorkDetailDialog from '@/components/WorkDetailDialog';
import { works, type Work } from '@/data/works';

const AVATAR_URL = '/头像.jpg';

const INFO_ITEMS = [
  {
    icon: GraduationCap,
    label: '职业身份',
    value: '应届毕业生',
  },
  {
    icon: Briefcase,
    label: '最近在做',
    value: '正在学习 AI 应用开发，同时在找工作',
  },
  {
    icon: Heart,
    label: '关注方向',
    value: 'AI 应用开发',
  },
  {
    icon: MessageCircle,
    label: '微信',
    value: 'wxid_vwhniy2zb4bd2',
  },
];

const INTERESTS = [
  { icon: Circle, label: '乒乓球' },
  { icon: Gamepad2, label: '游戏' },
];

export default function HomePage() {
  const [selectedWork, setSelectedWork] = useState<Work | null>(null);
  const [workDialogOpen, setWorkDialogOpen] = useState(false);

  const handleViewWork = (work: Work) => {
    setSelectedWork(work);
    setWorkDialogOpen(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary/3 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-xl mx-auto px-4 py-12 md:py-16 space-y-10">
        <header className="flex flex-col items-center text-center">
          <Dialog>
            <DialogTrigger asChild>
              <div className="relative group cursor-pointer mb-6">
                <div className="absolute inset-0 bg-gradient-primary rounded-full blur-xl opacity-0 group-hover:opacity-60 transition-opacity duration-500" />
                <Avatar className="relative w-28 h-28 md:w-32 md:h-32 border-2 border-primary/30 shadow-avatar transition-all duration-500 group-hover:border-primary/60 group-hover:scale-105 group-hover:shadow-hover">
                  <AvatarImage src={AVATAR_URL} alt="杨zz的头像" className="object-cover" />
                  <AvatarFallback className="bg-primary/20 text-primary text-3xl font-bold border border-primary/30">
                    杨
                  </AvatarFallback>
                </Avatar>
                <div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg border-2 border-card transition-all duration-300 group-hover:scale-110 group-hover:shadow-primary/50">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap">
                  <span className="inline-flex items-center gap-1 text-xs text-primary font-medium bg-primary/10 px-3 py-1 rounded-full border border-primary/20">
                    <Sparkles className="w-3 h-3" />
                    点击与AI分身聊天
                  </span>
                </div>
              </div>
            </DialogTrigger>
            <DialogContent className="max-w-lg p-0 overflow-hidden">
              <ChatSection />
            </DialogContent>
          </Dialog>

          <div className="space-y-2">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight bg-gradient-to-r from-primary via-foreground to-primary bg-clip-text text-transparent">
              杨zz
            </h1>
            <p className="text-base text-muted-foreground">
              一个刚毕业的大学生
            </p>
          </div>

          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <Badge variant="outline" className="text-xs font-medium border-primary/30 text-primary bg-primary/5 hover:bg-primary/10 transition-colors">
              应届生
            </Badge>
            <Badge variant="outline" className="text-xs font-medium border-primary/30 text-primary bg-primary/5 hover:bg-primary/10 transition-colors">
              AI 应用开发
            </Badge>
          </div>

          <div className="mt-6 flex items-center gap-1 text-sm text-muted-foreground">
            <span>欢迎来到我的个人主页</span>
            <ArrowRight className="w-4 h-4" />
          </div>
        </header>

        <section className="animate-fade-in" style={{ animationDelay: '100ms' }}>
          <div className="flex items-center gap-3 mb-5">
            <div className="w-1.5 h-6 rounded-full bg-gradient-primary" />
            <h2 className="text-xl font-bold text-foreground">关于我</h2>
          </div>
          
          <div className="space-y-3">
            {INFO_ITEMS.map((item) => (
              <div 
                key={item.label} 
                className="group flex items-start gap-4 p-4 rounded-xl bg-card/50 border border-border/50 hover:border-primary/30 hover:bg-card/80 transition-all duration-300"
              >
                <div className="shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-muted-foreground mb-1 font-medium uppercase tracking-wider">{item.label}</p>
                  <p className="text-sm text-foreground leading-relaxed">{item.value}</p>
                </div>
              </div>
            ))}
            
            <div className="group flex items-start gap-4 p-4 rounded-xl bg-card/50 border border-border/50 hover:border-primary/30 hover:bg-card/80 transition-all duration-300">
              <div className="shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <Heart className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-muted-foreground mb-2 font-medium uppercase tracking-wider">兴趣爱好</p>
                <div className="flex flex-wrap gap-2">
                  {INTERESTS.map((interest) => (
                    <span
                      key={interest.label}
                      className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full bg-primary/5 text-primary border border-primary/20 hover:bg-primary/10 transition-colors"
                    >
                      <interest.icon className="w-3.5 h-3.5" />
                      {interest.label}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="animate-fade-in" style={{ animationDelay: '200ms' }}>
          <div className="flex items-center gap-3 mb-5">
            <div className="w-1.5 h-6 rounded-full bg-gradient-primary" />
            <h2 className="text-xl font-bold text-foreground">我的作品</h2>
          </div>

          <div className="space-y-3">
            {works.map((work) => (
              <WorkCard key={work.id} work={work} onView={handleViewWork} />
            ))}
          </div>
        </section>

        <footer className="text-center pt-8 border-t border-border/30">
          <p className="text-xs text-muted-foreground">
            © 2026 杨zz · 欢迎通过数字分身了解更多
          </p>
        </footer>
      </div>

      <WorkDetailDialog
        work={selectedWork}
        open={workDialogOpen}
        onOpenChange={setWorkDialogOpen}
      />
    </div>
  );
}

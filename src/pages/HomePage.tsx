import { GraduationCap, Briefcase, Heart, Gamepad2, Circle } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import ChatSection from '@/components/ChatSection';

const AVATAR_URL = 'https://miaoda-site-img.cdn.bcebos.com/images/baidu_image_search_4d838647-a044-4531-adb8-408ad579050b.jpg';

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
];

const INTERESTS = [
  { icon: Circle, label: '乒乓球' },
  { icon: Gamepad2, label: '游戏' },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* 顶部装饰条 */}
      <div className="h-1 w-full bg-gradient-primary" />

      <div className="max-w-2xl mx-auto px-4 py-8 md:py-12 space-y-8">
        {/* 头部区域 */}
        <header className="flex flex-col items-center text-center animate-fade-in">
          <Avatar className="w-24 h-24 md:w-28 md:h-28 border-4 border-accent shadow-card">
            <AvatarImage src={AVATAR_URL} alt="杨zz的头像" className="object-cover" />
            <AvatarFallback className="bg-primary text-primary-foreground text-2xl font-bold">
              杨
            </AvatarFallback>
          </Avatar>
          <h1 className="mt-4 text-2xl md:text-3xl font-bold text-foreground tracking-tight">
            杨zz
          </h1>
          <p className="mt-1.5 text-base text-muted-foreground">
            一个刚毕业的大学生
          </p>
          <div className="mt-3 flex flex-wrap justify-center gap-2">
            <Badge variant="secondary" className="text-xs font-medium">
              应届生
            </Badge>
            <Badge variant="secondary" className="text-xs font-medium">
              AI 应用开发
            </Badge>
          </div>
        </header>

        {/* 个人信息展示区 */}
        <section className="animate-fade-in" style={{ animationDelay: '100ms' }}>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-1 h-6 rounded-full bg-primary" />
            <h2 className="text-lg font-bold text-foreground">关于我</h2>
          </div>
          <div className="rounded-lg border border-border bg-card shadow-card divide-y divide-border">
            {INFO_ITEMS.map((item) => (
              <div key={item.label} className="flex items-start gap-3 p-4">
                <div className="shrink-0 w-9 h-9 rounded-md bg-accent flex items-center justify-center">
                  <item.icon className="w-4.5 h-4.5 text-primary" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-muted-foreground mb-0.5">{item.label}</p>
                  <p className="text-sm font-medium text-foreground">{item.value}</p>
                </div>
              </div>
            ))}
            {/* 兴趣爱好 */}
            <div className="flex items-start gap-3 p-4">
              <div className="shrink-0 w-9 h-9 rounded-md bg-accent flex items-center justify-center">
                <Heart className="w-4.5 h-4.5 text-primary" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs text-muted-foreground mb-1.5">兴趣爱好</p>
                <div className="flex flex-wrap gap-2">
                  {INTERESTS.map((interest) => (
                    <span
                      key={interest.label}
                      className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full bg-accent text-accent-foreground"
                    >
                      <interest.icon className="w-3 h-3" />
                      {interest.label}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 数字分身聊天区 */}
        <div style={{ animationDelay: '200ms' }}>
          <ChatSection />
        </div>

        {/* 页脚 */}
        <footer className="text-center text-xs text-muted-foreground pb-4">
          <p>© 2026 杨zz · 欢迎通过数字分身了解更多</p>
        </footer>
      </div>
    </div>
  );
}
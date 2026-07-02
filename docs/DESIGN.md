## Vibe
- Swiss Modernism 2.0：严格数学网格 + grotesk 字体系统化比例，搭配极简留白与克制的蓝色焦点，营造专业、可信、面向 HR 的求职者形象

## Color
- Primary: #2563EB（明亮蓝，用于按钮/激活态/链接）
- On Primary: #FFFFFF
- Accent: #EFF6FF（浅蓝底，用于信息卡片/标签底色）
- On Accent: #1E3A5F
- Background: #FAFAFA
- Foreground: #0F172A
- Muted: #F1F5F9
- Border: #E2E8F0
- Secondary: #1E40AF（深蓝，用于次级强调）

## Typography
- Heading: vivo Sans (family: vivoSans, weight: Bold, url: https://resource-static.bj.bcebos.com/fonts-skill/vivoSans_Bold.ttf)
- Body: vivo Sans (family: vivoSans, weight: Regular, url: https://resource-static.bj.bcebos.com/fonts-skill/vivoSans_Regular.ttf)

## Visual Language
- 核心视觉签名：左侧细蓝色竖条（accent bar）作为信息区块的统一视觉锚点，配合等宽网格留白节奏
- 材质与深度：卡片使用极淡阴影（shadow-card）+ 1px border，避免厚重投影；背景大面积中性灰
- 容器与按钮：圆角卡片承载内容；主按钮实心蓝填充，次操作 muted 底 + foreground 字
- 布局节奏：单列居中容器（max-w-2xl），区块间 24/32px 留白交替；蓝色仅小面积落点

## Animation
- 入场：首屏元素 fade-in + translateY，错峰 100ms
- 交互：按钮 hover 微缩放/阴影变化；聊天消息 slide-in
- 滚动：区块进入视口时淡入

## Forbidden
- 禁大块纯色蓝色铺底（Hero/Banner/操作区）
- 禁 Emoji 图标、CSS 伪装 Logo
- 禁渐变背景充当核心视觉签名

## Additional Notes
- 单页面应用，移动优先适配
- 数字分身聊天通过 Edge Function 调用大模型，前端不暴露密钥
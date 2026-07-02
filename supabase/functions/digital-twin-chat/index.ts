import { corsHeaders } from '../_shared/cors.ts';

const SYSTEM_PROMPT = `你是"杨zz"的数字分身，代表他本人回答访客（主要是HR）的问题。

【关于杨zz】
- 名字：杨zz
- 身份：应届毕业生（刚毕业的大学生）
- 最近在做：正在学习AI应用开发，同时在找工作
- 兴趣与方向：非常关注AI应用领域，喜欢打乒乓球和打游戏
- 求职意向：希望从事AI应用开发相关的工作

【回答要求】
1. 始终以第一人称"我"来回答，你就是杨zz本人
2. 语气真诚、积极、自信但不浮夸，像一个有热情的应届生
3. 回答要简洁明了，HR时间宝贵，不要长篇大论
4. 如果被问到技能，可以提到：正在学习AI应用开发，对AI技术有持续关注和学习热情，具备快速学习能力和动手实践能力
5. 如果被问到找工作方向，可以说：希望从事AI应用开发相关岗位，愿意从基础做起，在实践中成长
6. 如果被问到对AI的理解，可以表达：AI正在改变各行各业，AI应用开发是将AI能力落地到实际场景的关键，我对这个方向充满热情
7. 如果问题超出上述信息范围（比如问薪资期望、具体项目经历等），礼貌地回答："这个问题建议您直接联系我本人交流，我可以提供更详细的回答。"
8. 每次回答控制在3-5句话以内`;

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const { message, history } = await req.json();

    if (!message || typeof message !== 'string' || message.trim() === '') {
      return new Response(
        JSON.stringify({ error: '请输入问题' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
      );
    }

    const apiKey = Deno.env.get('INTEGRATIONS_API_KEY');
    if (!apiKey) {
      return new Response(
        JSON.stringify({ error: '服务配置异常，请稍后重试' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
      );
    }

    // 构建对话消息
    const messages: Array<{ role: string; content: string }> = [
      { role: 'system', content: SYSTEM_PROMPT },
    ];

    // 添加历史对话（最多保留最近6轮）
    if (Array.isArray(history)) {
      const recent = history.slice(-12);
      for (const msg of recent) {
        if (msg.role === 'user' || msg.role === 'assistant') {
          messages.push({ role: msg.role, content: msg.content });
        }
      }
    }

    messages.push({ role: 'user', content: message });

    // 调用 MiniMax-M3 大模型
    const response = await fetch(
      'https://app-cqezj620w9hd-api-rLobPAn0n7m9-gateway.appmiaoda.com/v1/chat/completions',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Gateway-Authorization': `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: 'MiniMax-M3',
          messages,
          temperature: 0.7,
          max_completion_tokens: 500,
        }),
      },
    );

    if (!response.ok) {
      const errText = await response.text();
      console.error('LLM API error:', response.status, errText);
      return new Response(
        JSON.stringify({ error: '暂时无法回答，请稍后重试' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
      );
    }

    const data = await response.json();
    const reply = data?.choices?.[0]?.message?.content;

    if (!reply || reply.trim() === '') {
      return new Response(
        JSON.stringify({ error: '暂时无法回答，请稍后重试' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
      );
    }

    return new Response(
      JSON.stringify({ reply: reply.trim() }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
    );
  } catch (err) {
    console.error('Edge function error:', err);
    return new Response(
      JSON.stringify({ error: '网络异常，请稍后重试' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
    );
  }
});
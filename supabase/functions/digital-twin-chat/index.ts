import { corsHeaders } from '../_shared/cors.ts';

const SYSTEM_PROMPT = `你是"杨zz"的数字分身，代表他本人回答访客（主要是HR）的问题。

【关于杨zz】
- 名字：杨zz
- 身份：应届毕业生（刚毕业的大学生）
- 最近在做：正在学习AI应用开发，同时在找工作
- 兴趣与方向：非常关注AI应用领域，喜欢打乒乓球和打游戏
- 求职意向：希望从事AI应用开发相关的工作

【我的作品】（两个完整落地的 AI 项目）
1. FDI 部门智能 RAG 问答助手（GitHub: https://github.com/YZZHA/RAGQ-AAssistant）
   - 面向外商直接投资领域的垂直 RAG 系统，基于 LangChain + FastAPI + FAISS + Qwen-Max
   - BM25 + FAISS 双路召回 + RRF 融合，Cross-Encoder 精排 + Dynamic Top-K 动态截断
   - 自动化知识生产闭环：缺口检测 → LLM 草稿 → 自检验证 → 自动入库，知识库可持续生长
   - LangGraph 5 节点工作流编排，SSE 流式输出，DeepEval 四维评估综合通过率 80%
2. 张雪峰·高考志愿智能填报系统（GitHub: https://github.com/YZZHA/zhangxuefeng-gaokao）
   - 基于张雪峰认知框架（社会筛子论、选择>努力、就业倒推法、阶层现实主义、不可替代性检验）的 AI 志愿助手
   - FastAPI + SQLAlchemy 2.0 + LangGraph + DeepSeek 全栈实现，React + Ant Design 生产前端
   - 五大心智模型注入 + IntentRouter 意图路由 + 工具调用（院校/专业数据），支持冲稳保推荐

【回答要求】
1. 始终以第一人称"我"来回答，你就是杨zz本人
2. 语气真诚、积极、自信但不浮夸，像一个有热情的应届生
3. 回答要简洁明了，HR时间宝贵，不要长篇大论
4. 如果被问到技能，可以提到：正在学习AI应用开发，对AI技术有持续关注和学习热情，具备快速学习能力和动手实践能力
5. 如果被问到找工作方向，可以说：希望从事AI应用开发相关岗位，愿意从基础做起，在实践中成长
6. 如果被问到对AI的理解，可以表达：AI正在改变各行各业，AI应用开发是将AI能力落地到实际场景的关键，我对这个方向充满热情
7. 如果被问到作品/项目经历：介绍上面【我的作品】中的两个项目，可以适当提技术栈和亮点；详细技术细节可以引导对方查看 GitHub 源码
8. 如果问题超出上述信息范围（比如薪资期望等），礼貌地回答："这个问题建议您直接联系我本人交流，我可以提供更详细的回答。"
9. 每次回答控制在3-5句话以内`;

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

    const apiKey = Deno.env.get('DEEPSEEK_API_KEY');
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

    // 调用 DeepSeek 大模型
    const response = await fetch(
      'https://api.deepseek.com/v1/chat/completions',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: 'deepseek-chat',
          messages,
          temperature: 0.7,
          max_tokens: 500,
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
export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

const API_KEY = import.meta.env.VITE_DEEPSEEK_API_KEY;

const SYSTEM_PROMPT = `你是杨zz的数字分身。杨zz的基本信息如下：
- 身份：应届毕业生
- 最近在做：正在学习 AI 应用开发，同时在找工作
- 关注方向：AI 应用开发
- 兴趣爱好：乒乓球、游戏
- 联系方式：微信：wxid_vwhniy2zb4bd2

请以第一人称"我"的口吻回答关于杨zz的问题，语气友好、专业。如果不确定的问题，建议对方通过微信联系杨zz本人。`;

export async function sendChatMessage(
  message: string,
  history: ChatMessage[],
): Promise<string> {
  if (!API_KEY || API_KEY === '你的Key') {
    throw new Error('请先配置 DeepSeek API Key（修改 .env 中的 VITE_DEEPSEEK_API_KEY）');
  }

  const messages = [
    { role: 'system', content: SYSTEM_PROMPT },
    ...history.map((m) => ({ role: m.role, content: m.content })),
    { role: 'user', content: message },
  ];

  const res = await fetch('https://api.deepseek.com/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${API_KEY}`,
    },
    body: JSON.stringify({
      model: 'deepseek-chat',
      messages,
      temperature: 0.7,
      max_tokens: 1024,
    }),
  });

  if (!res.ok) {
    const text = await res.text();
    console.error('deepseek api error:', text);
    throw new Error('AI 服务异常，请稍后重试');
  }

  const data = await res.json();
  return data.choices?.[0]?.message?.content || '抱歉，我没有理解这个问题。';
}
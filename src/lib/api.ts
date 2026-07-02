import { supabase } from '@/db/supabase';

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export async function sendChatMessage(
  message: string,
  history: ChatMessage[],
): Promise<string> {
  const { data, error } = await supabase.functions.invoke('digital-twin-chat', {
    body: { message, history },
    method: 'POST',
  });

  if (error) {
    const errorMsg = await error?.context?.text?.();
    console.error('edge function error in <digital-twin-chat>:', errorMsg || error?.message);
    throw new Error('网络异常，请稍后重试');
  }

  if (data?.error) {
    throw new Error(data.error);
  }

  if (!data?.reply) {
    throw new Error('暂时无法回答，请稍后重试');
  }

  return data.reply as string;
}
/**
 * 个人作品集数据
 * 作品信息维护于此文件，首页「我的作品」板块会自动渲染
 */

export interface WorkHighlight {
  title: string;
  detail: string;
}

export interface WorkMetric {
  value: string;
  label: string;
}

export interface Work {
  id: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  techStack: string[];
  highlights: WorkHighlight[];
  metrics: WorkMetric[];
  githubUrl: string;
}

export const works: Work[] = [
  {
    id: 'ragq-assistant',
    title: 'FDI 部门智能 RAG 问答助手',
    category: 'AI 应用 · RAG',
    tagline: '面向外商直接投资领域的垂直检索增强生成系统，实现从文档摄入到精准问答的全链路闭环',
    description:
      '构建面向 FDI 部门的垂直领域智能问答 Agent，解决产品相关问题解答效率低下的痛点。系统覆盖文档结构化切分、多路召回、精排、流式生成、自动评估与自动化知识生产的完整闭环，知识库可持续自生长。',
    techStack: [
      'Python 3.11+',
      'FastAPI',
      'LangChain',
      'LangGraph',
      'FAISS',
      'BM25 (jieba)',
      'Cross-Encoder (MiniLM)',
      'Qwen-Max',
      'Redis',
      'DeepEval',
      'SSE 流式',
    ],
    highlights: [
      {
        title: '双路召回 + RRF 融合',
        detail: 'BM25 精确匹配专有名词 + Embedding 语义召回，RRF 无需调参融合，兼顾精确与覆盖',
      },
      {
        title: 'Cross-Encoder 精排 + Dynamic Top-K',
        detail: 'token 级联合编码重排序，按分数分布动态决定送入 LLM 的片段数，精度提升同时降低 Token 消耗',
      },
      {
        title: '结构化 Chunk 策略',
        detail: 'H1/H2/H3 三级标题树 + 过短合并/过长拆分/overlap，LLM 语义切分带 MD5 缓存（首次后零额外调用）',
      },
      {
        title: '自动化知识生产闭环',
        detail: '缺口检测（分数阈值 + 用户反馈）→ LLM 草稿生成 → 自检验证 → 自动入库重建索引，知识库持续生长',
      },
      {
        title: 'LangGraph 工作流编排',
        detail: '5 节点 StateGraph（rewrite → decompose → retrieve → rerank → prepare）替代硬编码 Pipeline',
      },
      {
        title: 'DeepEval 四维评估',
        detail: 'AnswerRelevancy / Faithfulness / ContextualPrecision / ContextualRecall 覆盖全链路，综合通过率 80%',
      },
    ],
    metrics: [
      { value: '80%', label: 'DeepEval 综合通过率' },
      { value: '12', label: '知识库文档' },
      { value: '73', label: '索引 Chunk' },
      { value: '~10s', label: '启动即用' },
    ],
    githubUrl: 'https://github.com/YZZHA/RAGQ-AAssistant',
  },
  {
    id: 'gaokao-assistant',
    title: '张雪峰·高考志愿智能填报系统',
    category: 'AI 应用 · 全栈',
    tagline: '基于张雪峰认知框架的 AI 高考志愿助手，注入五大心智模型提供个性化院校专业推荐',
    description:
      '以张雪峰认知体系（社会筛子论、选择>努力、就业倒推法、阶层现实主义、不可替代性检验）为核心的 AI 志愿咨询系统。基于考生分数、省份、选科、家庭背景，通过 LangGraph 编排的多轮对话生成个性化策略，并提供冲/稳/保院校推荐与就业数据查询。',
    techStack: [
      'Python 3.11+',
      'FastAPI',
      'SQLAlchemy 2.0 async',
      'LangChain',
      'LangGraph',
      'DeepSeek',
      'React 18 + TS',
      'Ant Design',
      'Streamlit',
      'Docker',
      'SSE 流式',
    ],
    highlights: [
      {
        title: '五大心智模型注入',
        detail: '社会筛子论、选择>努力、就业倒推法、阶层现实主义、不可替代性检验，按触发条件自动匹配思维框架',
      },
      {
        title: 'LangGraph 对话流程',
        detail: 'IntentRouter 意图路由（咨询/查询/闲聊）→ 灵魂追问 → 思维框架匹配 → 工具检索 → 策略生成 → 风格渲染 → SSE 流式',
      },
      {
        title: '风格化表达引擎',
        detail: '短句快节奏、口头禅与东北方言元素，设置误区→事实打脸→金句总结的应答结构，还原张雪峰式表达',
      },
      {
        title: '完整数据模型',
        detail: '8 个 SQLAlchemy 模型：用户/考生档案/家庭背景/院校/专业/分数线/就业数据/对话记录，支持冲稳保推荐',
      },
      {
        title: 'Agent 工具调用',
        detail: 'school_tool / major_tool 通过 HTTP 回调自身 API 获取数据，实现 LLM 与结构化数据的闭环',
      },
      {
        title: '多端交付',
        detail: 'Streamlit MVP 快速验证 + React 生产前端 + Docker Compose 编排，JWT + bcrypt 安全认证',
      },
    ],
    metrics: [
      { value: '15', label: '预置院校' },
      { value: '15', label: '热门专业' },
      { value: '10', label: '就业数据' },
      { value: '5', label: '心智模型' },
    ],
    githubUrl: 'https://github.com/YZZHA/zhangxuefeng-gaokao',
  },
];

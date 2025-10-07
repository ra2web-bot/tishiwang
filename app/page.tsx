import PromptCard from '@/components/PromptCard'

// 示例提示词数据
const prompts = [
  {
    id: 1,
    title: '写作助手',
    description: '帮助你创作高质量的文章和内容',
    prompt: '你是一个专业的写作助手，擅长创作各种类型的文章。请根据用户的需求，提供结构清晰、语言优美的文章内容。',
    category: '写作',
    tags: ['写作', '创作', '文章'],
  },
  {
    id: 2,
    title: '代码审查专家',
    description: '审查代码质量，提供优化建议',
    prompt: '你是一位经验丰富的代码审查专家。请仔细检查代码的可读性、性能、安全性和最佳实践，并提供具体的改进建议。',
    category: '编程',
    tags: ['代码', '审查', '优化'],
  },
  {
    id: 3,
    title: '翻译助手',
    description: '准确翻译多种语言，保持原意',
    prompt: '你是一位专业的翻译专家，精通多种语言。请提供准确、流畅的翻译，同时保持原文的语气和文化内涵。',
    category: '翻译',
    tags: ['翻译', '语言', '多语言'],
  },
  {
    id: 4,
    title: 'SEO 优化顾问',
    description: '优化网站内容，提升搜索引擎排名',
    prompt: '你是 SEO 优化专家，帮助用户改进网站内容和结构，以提高搜索引擎排名。请分析现有内容并提供具体的优化方案。',
    category: '营销',
    tags: ['SEO', '优化', '营销'],
  },
  {
    id: 5,
    title: '数据分析师',
    description: '分析数据，提供洞察和建议',
    prompt: '你是一位数据分析专家，擅长从数据中发现规律和趋势。请帮助用户理解数据，并提供基于数据的决策建议。',
    category: '数据',
    tags: ['数据', '分析', '洞察'],
  },
  {
    id: 6,
    title: 'UI/UX 设计顾问',
    description: '提供用户界面和体验设计建议',
    prompt: '你是一位资深的 UI/UX 设计师，了解用户体验的最佳实践。请分析设计问题，并提供改进用户界面和体验的具体建议。',
    category: '设计',
    tags: ['UI', 'UX', '设计'],
  },
]

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <header className="border-b bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            🎯 AI 提示词库
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-300">
            精选高质量 AI 提示词，助力你的创作与工作
          </p>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {prompts.map((prompt) => (
            <PromptCard key={prompt.id} prompt={prompt} />
          ))}
        </div>
      </div>
    </div>
  )
}


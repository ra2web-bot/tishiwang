export default function Footer() {
  const friendLinks = [
    { name: 'OpenAI', url: 'https://openai.com' },
    { name: 'Claude', url: 'https://claude.ai' },
    { name: 'Midjourney', url: 'https://midjourney.com' },
    { name: 'Stable Diffusion', url: 'https://stability.ai' },
    { name: 'Hugging Face', url: 'https://huggingface.co' },
    { name: 'GitHub', url: 'https://github.com' },
  ]

  return (
    <footer className="bg-gray-900 text-white mt-auto">
      <div className="container mx-auto px-4 py-12">
        {/* Friend Links Section */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold mb-4 text-center">友情链接</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {friendLinks.map((link, index) => (
              <a
                key={index}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors duration-300 text-sm"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 mb-6"></div>

        {/* Copyright and Info */}
        <div className="text-center space-y-2">
          <p className="text-gray-400 text-sm">
            © 2025 AI 提示词库. 用于学习和展示目的
          </p>
          <p className="text-gray-500 text-xs">
            探索更多 AI 提示词，提升你的工作效率
          </p>
        </div>
      </div>
    </footer>
  )
}


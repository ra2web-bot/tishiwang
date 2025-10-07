'use client'

import { useState } from 'react'

interface Prompt {
  id: number
  title: string
  description: string
  prompt: string
  category: string
  tags: string[]
}

interface PromptCardProps {
  prompt: Prompt
}

export default function PromptCard({ prompt }: PromptCardProps) {
  const [copied, setCopied] = useState(false)
  const [expanded, setExpanded] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(prompt.prompt)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('复制失败:', err)
    }
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 border border-gray-200 dark:border-gray-700">
      {/* Category Badge */}
      <div className="flex items-center justify-between mb-3">
        <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white">
          {prompt.category}
        </span>
      </div>

      {/* Title */}
      <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">
        {prompt.title}
      </h3>

      {/* Description */}
      <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm">
        {prompt.description}
      </p>

      {/* Prompt Content */}
      <div className="mb-4">
        <div
          className={`text-sm text-gray-700 dark:text-gray-400 bg-gray-50 dark:bg-gray-900 rounded-lg p-4 ${
            expanded ? '' : 'line-clamp-3'
          } cursor-pointer`}
          onClick={() => setExpanded(!expanded)}
        >
          {prompt.prompt}
        </div>
        {prompt.prompt.length > 100 && (
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-xs text-blue-500 hover:text-blue-700 mt-2"
          >
            {expanded ? '收起' : '展开更多'}
          </button>
        )}
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-4">
        {prompt.tags.map((tag, index) => (
          <span
            key={index}
            className="px-2 py-1 text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded"
          >
            #{tag}
          </span>
        ))}
      </div>

      {/* Actions */}
      <button
        onClick={handleCopy}
        className={`w-full py-2 px-4 rounded-lg font-medium transition-all duration-300 ${
          copied
            ? 'bg-green-500 text-white'
            : 'bg-gradient-to-r from-blue-500 to-purple-500 text-white hover:from-blue-600 hover:to-purple-600'
        }`}
      >
        {copied ? '✓ 已复制' : '复制提示词'}
      </button>
    </div>
  )
}


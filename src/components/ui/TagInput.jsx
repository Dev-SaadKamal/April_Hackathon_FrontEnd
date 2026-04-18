import { useState } from 'react'

export default function TagInput({ tags, onChange, placeholder = 'Type and press Enter' }) {
  const [input, setInput] = useState('')

  const addTag = () => {
    const trimmed = input.trim().toLowerCase()
    if (trimmed && !tags.includes(trimmed)) onChange([...tags, trimmed])
    setInput('')
  }

  const removeTag = (tag) => onChange(tags.filter(t => t !== tag))

  const onKeyDown = (e) => {
    if (e.key === 'Enter') { e.preventDefault(); addTag() }
    if (e.key === 'Backspace' && !input && tags.length) removeTag(tags[tags.length - 1])
  }

  return (
    <div className="flex flex-wrap gap-2 p-3 border border-gray-200 rounded-lg min-h-[48px] focus-within:ring-2 focus-within:ring-indigo-500">
      {tags.map(tag => (
        <span key={tag} className="flex items-center gap-1 bg-indigo-100 text-indigo-700 px-2.5 py-1 rounded-full text-sm font-medium">
          {tag}
          <button type="button" onClick={() => removeTag(tag)} className="hover:text-indigo-900">×</button>
        </span>
      ))}
      <input
        value={input}
        onChange={e => setInput(e.target.value)}
        onKeyDown={onKeyDown}
        onBlur={addTag}
        placeholder={tags.length === 0 ? placeholder : ''}
        className="flex-1 min-w-[120px] outline-none text-sm text-gray-700 bg-transparent"
      />
    </div>
  )
}
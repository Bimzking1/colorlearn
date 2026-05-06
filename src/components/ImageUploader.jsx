import { useState, useRef } from 'react'
import { supabase } from '../lib/supabase'

export default function ImageUploader({ colors, onUploaded }) {
  const [colorId, setColorId] = useState(colors[0]?.id || '')
  const [uploading, setUploading] = useState(false)
  const [label, setLabel] = useState('')
  const [error, setError] = useState('')
  const fileRef = useRef(null)

  const handleUpload = async (e) => {
    e.preventDefault()

    const file = fileRef.current?.files?.[0]
    if (!file) {
      setError('Please select an image file.')
      return
    }

    if (!colorId) {
      setError('Please select a color.')
      return
    }

    if (!label.trim()) {
      setError('Please enter a label for this image (e.g. "Apple").')
      return
    }

    if (!file.type.startsWith('image/')) {
      setError('Only image files are allowed (JPG, PNG, GIF, WebP).')
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      setError('Image must be smaller than 5MB.')
      return
    }

    setError('')
    setUploading(true)

    try {
      const ext = file.name.split('.').pop()
      const fileName = `${colorId}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`

      const { error: uploadError } = await supabase.storage
        .from('color-images')
        .upload(fileName, file, {
          cacheControl: '3600',
          upsert: false,
        })

      if (uploadError) throw uploadError

      const { data: urlData } = supabase.storage
        .from('color-images')
        .getPublicUrl(fileName)

      const publicUrl = urlData.publicUrl

      const { error: dbError } = await supabase
        .from('color_images')
        .insert({
          color_id: colorId,
          image_url: publicUrl,
          label: label.trim(),
        })

      if (dbError) throw dbError

      setLabel('')
      if (fileRef.current) fileRef.current.value = ''

      if (onUploaded) onUploaded()
    } catch (err) {
      console.error('Upload failed:', err)
      setError(err.message || 'Upload failed. Please try again.')
    } finally {
      setUploading(false)
    }
  }

  return (
    <form onSubmit={handleUpload} className="space-y-3">
      {error && (
        <div className="bg-red-50 text-red-700 text-sm px-3 py-2 rounded-lg border border-red-200 dark:bg-red-900/20 dark:text-red-400 dark:border-red-800">
          {error}
        </div>
      )}

      {/* Color Selector */}
      <div>
        <label className="block text-sm font-medium text-ink-700 dark:text-ink-300 mb-1.5">
          Attach to Color
        </label>
        <div className="flex items-center gap-3">
          <select
            value={colorId}
            onChange={(e) => setColorId(e.target.value)}
            className="input-field flex-1"
            required
          >
            <option value="">— Select a color —</option>
            {colors.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} ({c.hex})
              </option>
            ))}
          </select>
          {/* Live preview */}
          {colorId && (
            <div
              className="w-10 h-10 rounded-lg border border-surface-200 dark:border-surface-300 shrink-0 transition-colors duration-200"
              style={{
                backgroundColor: colors.find((c) => c.id === colorId)?.hex || '#CCC',
              }}
              aria-label="Selected color preview"
            />
          )}
        </div>
      </div>

      {/* Label */}
      <div>
        <label className="block text-sm font-medium text-ink-700 dark:text-ink-300 mb-1.5">
          Image Label
        </label>
        <input
          type="text"
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          className="input-field"
          placeholder='e.g. "Apple", "Ocean", "Sunflower"'
          required
        />
      </div>

      {/* File */}
      <div>
        <label className="block text-sm font-medium text-ink-700 dark:text-ink-300 mb-1.5">
          Image File
        </label>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          className="input-field text-sm file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-brand-100 dark:file:bg-brand-900/30 file:text-brand-700 dark:file:text-brand-400 hover:file:bg-brand-200 dark:hover:file:bg-brand-900/50 file:cursor-pointer file:transition-colors"
          required
        />
        <p className="text-xs text-ink-300 mt-1">
          JPG, PNG, GIF, or WebP — max 5MB
        </p>
      </div>

      <button
        type="submit"
        disabled={uploading}
        className="btn-primary w-full"
      >
        {uploading ? (
          <span className="flex items-center justify-center gap-2">
            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Uploading...
          </span>
        ) : (
          'Upload Image'
        )}
      </button>
    </form>
  )
}
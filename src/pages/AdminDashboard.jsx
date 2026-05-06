/* eslint-disable react-hooks/set-state-in-effect */

import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import Modal from './../components/Modal'
import ColorForm from './ColorForm'
import QuizForm from './QuizForm'
import ImageUploader from './../components/ImageUploader'

const TABS = [
  { id: 'colors', label: 'Colors' },
  { id: 'quizzes', label: 'Quizzes' },
  { id: 'images', label: 'Images' },
]

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('colors')
  const [colors, setColors] = useState([])
  const [quizzes, setQuizzes] = useState([])
  const [images, setImages] = useState([])
  const [loading, setLoading] = useState(true)
  const [modal, setModal] = useState(null) // { type, data? }

  // Fetch all data
  const fetchAll = useCallback(async () => {
    setLoading(true)
    try {
      const [cRes, qRes, iRes] = await Promise.all([
        supabase.from('colors').select('*').order('name'),
        supabase.from('quizzes').select('*').order('created_at', { ascending: false }),
        supabase.from('color_images').select('*').order('created_at', { ascending: false }),
      ])
      if (cRes.error) throw cRes.error
      if (qRes.error) throw qRes.error
      if (iRes.error) throw iRes.error
      setColors(cRes.data || [])
      setQuizzes(qRes.data || [])
      setImages(iRes.data || [])
    } catch (err) {
      console.error('Failed to fetch admin data:', err)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchAll()
  }, [fetchAll])

  // ─── Color CRUD ───

  const handleAddColor = async (data) => {
    const { error } = await supabase.from('colors').insert(data)
    if (error) { alert('Error: ' + error.message); return }
    setModal(null)
    fetchAll()
  }

  const handleEditColor = async (data) => {
    const { error } = await supabase
      .from('colors')
      .update(data)
      .eq('id', modal.data.id)
    if (error) { alert('Error: ' + error.message); return }
    setModal(null)
    fetchAll()
  }

  const handleDeleteColor = async (id) => {
    if (!confirm('Delete this color? All linked quizzes and images will also be deleted.')) return
    const { error } = await supabase.from('colors').delete().eq('id', id)
    if (error) { alert('Error: ' + error.message); return }
    fetchAll()
  }

  // ─── Quiz CRUD ───

  const handleAddQuiz = async (data) => {
    const { error } = await supabase.from('quizzes').insert(data)
    if (error) { alert('Error: ' + error.message); return }
    setModal(null)
    fetchAll()
  }

  const handleEditQuiz = async (data) => {
    const { error } = await supabase
      .from('quizzes')
      .update(data)
      .eq('id', modal.data.id)
    if (error) { alert('Error: ' + error.message); return }
    setModal(null)
    fetchAll()
  }

  const handleDeleteQuiz = async (id) => {
    if (!confirm('Delete this quiz?')) return
    const { error } = await supabase.from('quizzes').delete().eq('id', id)
    if (error) { alert('Error: ' + error.message); return }
    fetchAll()
  }

  // ─── Image Delete ───

  const handleDeleteImage = async (img) => {
    if (!confirm(`Delete image "${img.label}"?`)) return

    // Try to delete from storage (extract path from URL)
    try {
      const url = new URL(img.image_url)
      const pathParts = url.pathname.split('/color-images/')
      if (pathParts.length > 1) {
        await supabase.storage.from('color-images').remove([pathParts[1]])
      }
    } catch (e) {
      console.warn('Could not delete from storage:', e)
    }

    // Always delete the DB record
    const { error } = await supabase.from('color_images').delete().eq('id', img.id)
    if (error) { alert('Error: ' + error.message); return }
    fetchAll()
  }

  // Helper: get color name by id
  const getColorName = (id) => {
    const c = colors.find((c) => c.id === id)
    return c ? c.name : 'Unknown'
  }

  const getColorHex = (id) => {
    const c = colors.find((c) => c.id === id)
    return c ? c.hex : '#CCCCCC'
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      {/* Page Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-ink-900">Admin Dashboard</h1>
          <p className="text-ink-500 text-sm mt-1">
            Manage colors, quizzes, and images
          </p>
        </div>
      </div>

      {/* Tab Bar */}
      <div className="flex gap-1 mb-8 bg-surface-100 p-1 rounded-xl w-fit">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`text-sm font-medium px-5 py-2.5 rounded-lg transition-all duration-150 ${
              activeTab === tab.id
                ? 'bg-white text-ink-900 shadow-sm'
                : 'text-ink-500 hover:text-ink-700'
            }`}
          >
            {tab.label}
            <span className="ml-1.5 text-xs opacity-60">
              {tab.id === 'colors' && colors.length}
              {tab.id === 'quizzes' && quizzes.length}
              {tab.id === 'images' && images.length}
            </span>
          </button>
        ))}
      </div>

      {/* Loading */}
      {loading && (
        <div className="flex items-center justify-center py-20">
          <div className="w-8 h-8 border-2 border-brand-200 border-t-brand-600 rounded-full animate-spin" />
        </div>
      )}

      {/* ═══════ COLORS TAB ═══════ */}
      {!loading && activeTab === 'colors' && (
        <div>
          <div className="flex justify-end mb-4">
            <button
              onClick={() => setModal({ type: 'addColor' })}
              className="btn-primary"
            >
              + Add Color
            </button>
          </div>

          {colors.length === 0 ? (
            <EmptyState message="No colors yet. Add your first color to get started." />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {colors.map((c) => (
                <div key={c.id} className="card p-4 flex items-start gap-4">
                  <div
                    className="w-14 h-14 rounded-xl border border-surface-200 shrink-0"
                    style={{ backgroundColor: c.hex }}
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-ink-900">{c.name}</h3>
                    <code className="text-xs text-ink-500 font-mono">{c.hex}</code>
                    <p className="text-xs text-ink-500 mt-1 line-clamp-2">
                      {c.description}
                    </p>
                  </div>
                  <div className="flex gap-1 shrink-0">
                    <button
                      onClick={() => setModal({ type: 'editColor', data: c })}
                      className="w-8 h-8 flex items-center justify-center rounded-lg text-ink-400 hover:text-ink-700 hover:bg-surface-100 transition-colors"
                      aria-label={`Edit ${c.name}`}
                    >
                      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M11.5 1.5a2.121 2.121 0 013 3L5 14l-4 1 1-4L11.5 1.5z" />
                      </svg>
                    </button>
                    <button
                      onClick={() => handleDeleteColor(c.id)}
                      className="w-8 h-8 flex items-center justify-center rounded-lg text-ink-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                      aria-label={`Delete ${c.name}`}
                    >
                      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                        <path d="M2 4h12M5.33 4V2.67a1.33 1.33 0 011.34-1.34h2.66a1.33 1.33 0 011.34 1.34V4m2 0v9.33a1.33 1.33 0 01-1.34 1.34H4.67a1.33 1.33 0 01-1.34-1.34V4h9.34z" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ═══════ QUIZZES TAB ═══════ */}
      {!loading && activeTab === 'quizzes' && (
        <div>
          <div className="flex justify-end mb-4">
            <button
              onClick={() => setModal({ type: 'addQuiz' })}
              className="btn-primary"
            >
              + Add Quiz
            </button>
          </div>

          {quizzes.length === 0 ? (
            <EmptyState message="No quizzes yet. Add colors first, then create quizzes." />
          ) : (
            <div className="space-y-3">
              {quizzes.map((q) => (
                <div key={q.id} className="card p-4 flex items-center gap-4">
                  <div
                    className="w-10 h-10 rounded-lg border border-surface-200 shrink-0"
                    style={{ backgroundColor: getColorHex(q.color_id) }}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-ink-900 text-sm">{q.question}</p>
                    <p className="text-xs text-ink-500 mt-0.5">
                      Answer: <span className="font-medium text-ink-700">{q.correct_answer}</span>
                      {' · '}
                      Color: {getColorName(q.color_id)}
                      {' · '}
                      Options: {q.options.join(', ')}
                    </p>
                  </div>
                  <div className="flex gap-1 shrink-0">
                    <button
                      onClick={() => setModal({ type: 'editQuiz', data: q })}
                      className="w-8 h-8 flex items-center justify-center rounded-lg text-ink-400 hover:text-ink-700 hover:bg-surface-100 transition-colors"
                      aria-label="Edit quiz"
                    >
                      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M11.5 1.5a2.121 2.121 0 013 3L5 14l-4 1 1-4L11.5 1.5z" />
                      </svg>
                    </button>
                    <button
                      onClick={() => handleDeleteQuiz(q.id)}
                      className="w-8 h-8 flex items-center justify-center rounded-lg text-ink-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                      aria-label="Delete quiz"
                    >
                      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                        <path d="M2 4h12M5.33 4V2.67a1.33 1.33 0 011.34-1.34h2.66a1.33 1.33 0 011.34 1.34V4m2 0v9.33a1.33 1.33 0 01-1.34 1.34H4.67a1.33 1.33 0 01-1.34-1.34V4h9.34z" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ═══════ IMAGES TAB ═══════ */}
      {!loading && activeTab === 'images' && (
        <div>
          {/* Upload Section */}
          <div className="card p-6 mb-8">
            <h2 className="font-bold text-ink-900 mb-1">Upload New Image</h2>
            <p className="text-sm text-ink-500 mb-4">
              Images are stored in Supabase Storage and linked to a color.
            </p>

            {colors.length === 0 ? (
              <p className="text-sm text-ink-500 bg-surface-50 px-4 py-3 rounded-lg border border-surface-200">
                Add at least one color before uploading images.
              </p>
            ) : (
              <ImageUploader colorId={colors[0].id} onUploaded={fetchAll} />
            )}

            {colors.length > 1 && (
              <p className="text-xs text-ink-300 mt-3">
                Tip: The image will be linked to <strong>{colors[0].name}</strong>.
                You can change which color gets the upload by reordering colors (the first one is used).
                For more control, you can edit the database directly.
              </p>
            )}
          </div>

          {/* Image Grid */}
          {images.length === 0 ? (
            <EmptyState message="No images uploaded yet." />
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {images.map((img) => (
                <div key={img.id} className="card overflow-hidden group relative">
                  <div className="aspect-square overflow-hidden bg-surface-100">
                    <img
                      src={img.image_url}
                      alt={img.label}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                  </div>
                  <div className="px-3 py-2.5 flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-ink-700">{img.label}</p>
                      <p className="text-xs text-ink-500">{getColorName(img.color_id)}</p>
                    </div>
                    <button
                      onClick={() => handleDeleteImage(img)}
                      className="w-7 h-7 flex items-center justify-center rounded-lg text-ink-400 hover:text-red-600 hover:bg-red-50 transition-colors opacity-0 group-hover:opacity-100"
                      aria-label={`Delete image ${img.label}`}
                    >
                      <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <path d="M4 4l8 8M12 4l-8 8" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ═══════ MODALS ═══════ */}

      {/* Add Color Modal */}
      <Modal
        open={modal?.type === 'addColor'}
        onClose={() => setModal(null)}
        title="Add New Color"
      >
        <ColorForm
          onSubmit={handleAddColor}
          onCancel={() => setModal(null)}
        />
      </Modal>

      {/* Edit Color Modal */}
      <Modal
        open={modal?.type === 'editColor'}
        onClose={() => setModal(null)}
        title="Edit Color"
      >
        <ColorForm
          initialData={modal?.data}
          onSubmit={handleEditColor}
          onCancel={() => setModal(null)}
        />
      </Modal>

      {/* Add Quiz Modal */}
      <Modal
        open={modal?.type === 'addQuiz'}
        onClose={() => setModal(null)}
        title="Add New Quiz"
      >
        <QuizForm
          colors={colors}
          onSubmit={handleAddQuiz}
          onCancel={() => setModal(null)}
        />
      </Modal>

      {/* Edit Quiz Modal */}
      <Modal
        open={modal?.type === 'editQuiz'}
        onClose={() => setModal(null)}
        title="Edit Quiz"
      >
        <QuizForm
          colors={colors}
          initialData={modal?.data}
          onSubmit={handleEditQuiz}
          onCancel={() => setModal(null)}
        />
      </Modal>
    </div>
  )
}

function EmptyState({ message }) {
  return (
    <div className="text-center py-16 animate-fade-in-up">
      <div className="w-16 h-16 rounded-2xl bg-surface-100 flex items-center justify-center mx-auto mb-4">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="text-ink-300">
          <path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      </div>
      <p className="text-ink-500 text-sm">{message}</p>
    </div>
  )
}
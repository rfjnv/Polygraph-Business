import { useRef, useState } from 'react'
import { ImagePlus, Loader2 } from 'lucide-react'
import { uploadImage } from '../../lib/storage'

type ImageUploaderProps = {
  currentUrl?: string | null
  folder: string
  onUploaded: (url: string) => void
  label?: string
}

export function ImageUploader({ currentUrl, folder, onUploaded, label = 'Загрузить фото' }: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')

  const handleFile = async (file: File) => {
    setError('')
    setUploading(true)
    try {
      const url = await uploadImage(file, folder)
      onUploaded(url)
    } catch {
      setError('Не удалось загрузить. Проверьте Supabase Storage (bucket images).')
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="space-y-3">
      {currentUrl ? (
        <img
          src={currentUrl}
          alt=""
          className="h-32 w-full rounded-xl object-cover border border-white/10"
        />
      ) : null}
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0]
          if (file) void handleFile(file)
          e.target.value = ''
        }}
      />
      <button
        type="button"
        className="secondary-button text-sm"
        disabled={uploading}
        onClick={() => inputRef.current?.click()}
      >
        {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ImagePlus className="h-4 w-4" />}
        {uploading ? 'Загрузка…' : label}
      </button>
      {error ? <p className="text-sm text-red-400">{error}</p> : null}
    </div>
  )
}

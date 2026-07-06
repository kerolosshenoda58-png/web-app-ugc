import { useState, type FormEvent } from 'react'
import { Mail, ArrowRight, Check, Loader2 } from 'lucide-react'

interface EmailFormProps {
  variant?: 'hero' | 'banner' | 'inline'
  placeholder?: string
  buttonText?: string
  onSubmit?: (email: string) => Promise<void>
}

export default function EmailForm({
  variant = 'inline',
  placeholder = 'Enter your email',
  buttonText = 'Join Waitlist',
  onSubmit,
}: EmailFormProps) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const validateEmail = (value: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return re.test(value)
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setErrorMessage('')

    if (!email.trim()) {
      setStatus('error')
      setErrorMessage('Please enter your email')
      return
    }

    if (!validateEmail(email)) {
      setStatus('error')
      setErrorMessage('Please enter a valid email')
      return
    }

    setStatus('submitting')

    // Simulate API call - replace with your actual endpoint
    try {
      if (onSubmit) {
        await onSubmit(email)
      } else {
        // Default: simulate network delay
        await new Promise((resolve) => setTimeout(resolve, 1000))
      }
      setStatus('success')
      setEmail('')
    } catch {
      setStatus('error')
      setErrorMessage('Something went wrong. Please try again.')
    }
  }

  if (status === 'success') {
    return (
      <div
        className="flex items-center gap-3 rounded-full px-6 py-4"
        style={{
          backgroundColor: variant === 'banner' ? 'rgba(255,255,255,0.15)' : '#e8f5e9',
        }}
      >
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
          style={{ backgroundColor: variant === 'banner' ? '#ffffff' : '#2e7d32' }}
        >
          <Check
            size={16}
            style={{ color: variant === 'banner' ? '#6e8efb' : '#ffffff' }}
          />
        </div>
        <span
          className="text-sm font-medium"
          style={{ color: variant === 'banner' ? '#ffffff' : '#2e7d32' }}
        >
          You are on the list! We will be in touch soon.
        </span>
      </div>
    )
  }

  const isHero = variant === 'hero'
  const isBanner = variant === 'banner'

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div
        className={`flex items-center gap-2 rounded-full bg-white shadow-lg ${
          isHero ? 'p-2 max-w-[480px] mx-auto' : isBanner ? 'p-2 max-w-[440px] mx-auto' : 'p-2 max-w-[400px]'
        }`}
        style={{
          boxShadow: isBanner
            ? '0 4px 24px rgba(0,0,0,0.15)'
            : '0 4px 24px rgba(0,0,0,0.08)',
        }}
      >
        <div className="flex items-center flex-1 min-w-0 px-3">
          <Mail size={18} style={{ color: '#6b7fa3' }} className="flex-shrink-0 mr-2" />
          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value)
              if (status === 'error') {
                setStatus('idle')
                setErrorMessage('')
              }
            }}
            placeholder={placeholder}
            className="w-full bg-transparent text-sm font-normal outline-none placeholder:font-light"
            style={{ color: '#162d6c' }}
            disabled={status === 'submitting'}
          />
        </div>
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="flex items-center gap-2 rounded-full px-5 py-3 text-sm font-normal transition-all duration-200 flex-shrink-0 disabled:opacity-70"
          style={{
            backgroundColor: isBanner ? '#ffffff' : '#4987ff',
            color: isBanner ? '#6e8efb' : '#ffffff',
          }}
        >
          {status === 'submitting' ? (
            <Loader2 size={16} className="animate-spin" />
          ) : (
            <>
              <span className="hidden sm:inline">{buttonText}</span>
              <ArrowRight size={16} className="sm:hidden" />
            </>
          )}
        </button>
      </div>
      {status === 'error' && errorMessage && (
        <p className="text-xs mt-2 text-left px-4" style={{ color: '#e53935' }}>
          {errorMessage}
        </p>
      )}
    </form>
  )
}

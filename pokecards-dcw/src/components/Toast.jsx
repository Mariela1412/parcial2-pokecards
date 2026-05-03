import { useEffect } from 'react'

const Toast = ({ message, type = 'success', onClose }) => {
  useEffect(() => {
    const t = setTimeout(onClose, 4000)
    return () => clearTimeout(t)
  }, [onClose])

  const styles = {
    success: 'bg-rose-500 text-white',
    error: 'bg-red-500 text-white',
  }

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 animate-slide-up">
      <div className={`${styles[type]} px-5 py-3 rounded-full shadow-2xl flex items-center gap-3 font-body text-sm font-medium`}>
        <span>{type === 'success' ? '✓' : '✕'}</span>
        <span>{message}</span>
        <button onClick={onClose} className="opacity-70 hover:opacity-100 ml-1">✕</button>
      </div>
    </div>
  )
}

export default Toast
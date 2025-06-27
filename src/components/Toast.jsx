import { useEffect } from 'react'
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from 'lucide-react'
import { useUI, useAppDispatch } from '../store/hooks'
import { removeToast } from '../store/slices/uiSlice'

const Toast = () => {
  const dispatch = useAppDispatch()
  const { toasts } = useUI()

  const getIcon = (type) => {
    switch (type) {
      case 'success': return <CheckCircle />
      case 'error': return <AlertCircle />
      case 'warning': return <AlertTriangle />
      case 'info':
      default: return <Info />
    }
  }

  const handleClose = (toastId) => {
    dispatch(removeToast(toastId))
  }

  useEffect(() => {
    toasts.forEach(toast => {
      if (toast.duration) {
        const timer = setTimeout(() => {
          dispatch(removeToast(toast.id))
        }, toast.duration)

        return () => clearTimeout(timer)
      }
    })
  }, [toasts, dispatch])

  if (toasts.length === 0) return null

  return (
    <div className="toast-container">
      {toasts.map(toast => (
        <div key={toast.id} className={`toast toast-${toast.type}`}>
          <div className="toast-icon">
            {getIcon(toast.type)}
          </div>
          <div className="toast-content">
            <p>{toast.message}</p>
          </div>
          <button 
            className="toast-close"
            onClick={() => handleClose(toast.id)}
          >
            <X />
          </button>
        </div>
      ))}
    </div>
  )
}

export default Toast

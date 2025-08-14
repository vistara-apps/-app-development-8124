import React from 'react'
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react'
import { cn } from '../../lib/utils'

interface NotificationBannerProps {
  variant: 'info' | 'success' | 'warning'
  title: string
  message: string
  onClose?: () => void
}

export const NotificationBanner: React.FC<NotificationBannerProps> = ({
  variant,
  title,
  message,
  onClose
}) => {
  const icons = {
    info: Info,
    success: CheckCircle,
    warning: AlertCircle
  }

  const styles = {
    info: 'bg-blue-50 border-blue-200 text-blue-800',
    success: 'bg-green-50 border-green-200 text-green-800',
    warning: 'bg-yellow-50 border-yellow-200 text-yellow-800'
  }

  const Icon = icons[variant]

  return (
    <div className={cn(
      "flex items-start space-x-3 p-4 border rounded-lg",
      styles[variant]
    )}>
      <Icon className="h-5 w-5 mt-0.5 flex-shrink-0" />
      
      <div className="flex-1 min-w-0">
        <h4 className="text-sm font-medium">{title}</h4>
        <p className="text-sm mt-1">{message}</p>
      </div>
      
      {onClose && (
        <button
          onClick={onClose}
          className="flex-shrink-0 ml-auto pl-3"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  )
}
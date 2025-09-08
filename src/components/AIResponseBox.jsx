import React from 'react'
import { Loader2, AlertCircle, CheckCircle } from 'lucide-react'

export function AIResponseBox({ isLoading, error, title, children }) {
  if (isLoading) {
    return (
      <div className="card">
        <div className="flex items-center justify-center py-12">
          <div className="text-center space-y-4">
            <Loader2 className="w-8 h-8 text-primary animate-spin mx-auto" />
            <p className="text-text-secondary">AI is generating ideas...</p>
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="card border-red-200 bg-red-50">
        <div className="flex items-center space-x-3">
          <AlertCircle className="w-5 h-5 text-red-500" />
          <div>
            <h3 className="font-medium text-red-900">Error</h3>
            <p className="text-red-700 text-sm">{error}</p>
          </div>
        </div>
      </div>
    )
  }

  if (!children) {
    return null
  }

  return (
    <div className="card">
      {title && (
        <div className="flex items-center space-x-2 mb-4">
          <CheckCircle className="w-5 h-5 text-green-500" />
          <h3 className="font-medium text-text-primary">{title}</h3>
        </div>
      )}
      {children}
    </div>
  )
}
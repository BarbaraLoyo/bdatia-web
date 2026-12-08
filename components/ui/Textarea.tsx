import { forwardRef } from 'react'
import { fieldClasses } from './Input'

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: string
  label?: string
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className = '', error, label, id, ...props }, ref) => {
    const fieldId = id || props.name
    return (
      <div className="w-full">
        {label ? (
          <label htmlFor={fieldId} className="mb-1.5 block text-sm font-medium text-slate-700">
            {label}
          </label>
        ) : null}
        <textarea
          id={fieldId}
          className={[fieldClasses, 'py-3 resize-y', error ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : '', className].join(' ')}
          ref={ref}
          aria-invalid={!!error}
          {...props}
        />
        {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
      </div>
    )
  }
)

Textarea.displayName = 'Textarea'

import { useState } from 'react'
import Button from './Button'

const ButtonPropsApp = () => {
  const [message, setMessage] = useState('')

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap gap-4">
        <Button variant="primary" onClick={() => setMessage('Save button clicked (primary)')}>
          Save
        </Button>

        <Button variant="danger" onClick={() => setMessage('Delete button clicked (danger)')}>
          Delete
        </Button>
      </div>
      {message && (
        <p className="mt-4 text-sm font-medium text-slate-600">{message}</p>
      )}
    </div>
  )
}

export default ButtonPropsApp

import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const EMAIL_REGEX = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/

function validate({ email, password }) {
  const errors = {}
  if (!email.trim()) {
    errors.email = 'Email is required'
  } else if (!EMAIL_REGEX.test(email.trim())) {
    errors.email = 'Enter a valid email address'
  }
  if (!password) {
    errors.password = 'Password is required'
  }
  return errors
}

export function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    setFormError('')
    const validationErrors = validate({ email, password })
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) return

    try {
      login(email, password)
      navigate('/')
    } catch (err) {
      setFormError(err.message)
    }
  }

  const inputClass = (hasError) =>
    `w-full h-11 px-4 rounded-lg border text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-colors ${
      hasError
        ? 'border-red-400 focus:ring-red-200'
        : 'border-slate-200 focus:border-primary focus:ring-primary/20'
    }`

  return (
    <div className="container mx-auto px-4 py-12 max-w-md">
      <div className="bg-white rounded-xl border border-slate-200 p-8">
        <h1 className="text-2xl font-bold text-slate-900 mb-2">Login</h1>
        <p className="text-sm text-slate-500 mb-8">Get access to your Orders, Wishlist and Recommendations</p>

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1.5">Email</label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? 'email-error' : undefined}
              className={inputClass(errors.email)}
            />
            {errors.email && (
              <p id="email-error" className="mt-1.5 text-sm text-red-600">{errors.email}</p>
            )}
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="password" className="block text-sm font-medium text-slate-700">Password</label>
              <Link to="/login" className="text-xs font-bold text-primary hover:underline">Forgot password?</Link>
            </div>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              aria-invalid={!!errors.password}
              aria-describedby={errors.password ? 'password-error' : undefined}
              className={inputClass(errors.password)}
            />
            {errors.password && (
              <p id="password-error" className="mt-1.5 text-sm text-red-600">{errors.password}</p>
            )}
          </div>

          {formError && <p className="text-sm text-red-600">{formError}</p>}

          <button
            type="submit"
            className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-xl font-bold transition-colors"
          >
            LOGIN
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-slate-500">
          <Link to="/" className="font-bold text-primary hover:underline">Back to home</Link>
        </div>
      </div>
    </div>
  )
}

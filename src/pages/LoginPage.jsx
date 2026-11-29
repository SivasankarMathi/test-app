import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Mail, Lock, LogIn } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const EMAIL_REGEX = /^(?!.*\.\.)[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/

function validate(email, password) {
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
  const [submitting, setSubmitting] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const redirectTo = location.state?.from?.pathname || '/dashboard'

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validationErrors = validate(email, password)
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) return

    setSubmitting(true)
    try {
      await login(email, password)
      navigate(redirectTo, { replace: true })
    } catch (err) {
      setErrors({ form: err.message })
      setSubmitting(false)
    }
  }

  const inputClass = (hasError) =>
    `w-full h-11 pl-10 pr-3 rounded-lg text-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 border ${
      hasError
        ? 'border-red-500 dark:border-red-400'
        : 'border-slate-200 dark:border-slate-700'
    } focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-colors`

  return (
    <div className="container mx-auto px-4 py-12 max-w-md">
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm p-8">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-1">Login</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
          Get access to your orders, wishlist and recommendations.
        </p>

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3 top-3.5" />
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
            </div>
            {errors.email && (
              <p id="email-error" className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="password" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                Password
              </label>
              <Link to="/login" className="text-xs font-semibold text-primary hover:underline dark:text-blue-400">
                Forgot password?
              </Link>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3 top-3.5" />
              <input
                id="password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                aria-invalid={!!errors.password}
                aria-describedby={errors.password ? 'password-error' : undefined}
                className={inputClass(errors.password)}
              />
            </div>
            {errors.password && (
              <p id="password-error" className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                {errors.password}
              </p>
            )}
          </div>

          {errors.form && (
            <p className="text-sm font-medium text-red-600 dark:text-red-400">{errors.form}</p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full h-11 flex items-center justify-center gap-2 rounded-lg bg-primary text-primary-foreground font-bold hover:bg-blue-700 dark:hover:bg-blue-500 disabled:opacity-60 transition-colors"
          >
            <LogIn className="w-4 h-4" />
            {submitting ? 'Logging in…' : 'Login'}
          </button>
        </form>

        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-800 text-center text-sm text-slate-500 dark:text-slate-400">
          <Link to="/" className="font-semibold text-primary hover:underline dark:text-blue-400">
            ← Back to home
          </Link>
        </div>
      </div>
    </div>
  )
}

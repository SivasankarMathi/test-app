import { useNavigate } from 'react-router-dom'
import { Package, Heart, ShoppingCart, Wallet, LogOut } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const stats = [
  { label: 'Orders', value: '12', icon: Package, accent: 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-500/10' },
  { label: 'Wishlist', value: '8', icon: Heart, accent: 'text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-500/10' },
  { label: 'In Cart', value: '2', icon: ShoppingCart, accent: 'text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-500/10' },
  { label: 'Total Saved', value: '₹4,250', icon: Wallet, accent: 'text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-500/10' },
]

export function DashboardPage() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Dashboard</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Welcome back, <span className="font-semibold text-slate-700 dark:text-slate-200">{user?.email}</span>
          </p>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:text-red-600 dark:hover:text-red-400 hover:border-red-200 dark:hover:border-red-500/40 font-medium text-sm transition-colors"
        >
          <LogOut className="w-4 h-4" /> Logout
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map(({ label, value, icon: Icon, accent }) => (
          <div key={label} className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6 flex items-center gap-4">
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${accent}`}>
              <Icon className="w-6 h-6" />
            </div>
            <div>
              <div className="text-sm text-slate-500 dark:text-slate-400">{label}</div>
              <div className="text-xl font-bold text-slate-900 dark:text-slate-100">{value}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
        <h2 className="font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest text-sm p-6 border-b border-slate-200 dark:border-slate-700">
          Recent Activity
        </h2>
        <ul className="divide-y divide-slate-200 dark:divide-slate-700">
          {['Order #EP1042 delivered', 'Added Wireless Earbuds to wishlist', 'Order #EP1039 shipped'].map((item) => (
            <li key={item} className="px-6 py-4 text-sm text-slate-700 dark:text-slate-300">{item}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

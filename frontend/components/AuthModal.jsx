'use client'

import { useEffect, useRef, useState } from 'react'
import { XIcon } from 'lucide-react'
import toast from 'react-hot-toast'
import { useDispatch } from 'react-redux'
import { setAuth } from '@/lib/features/auth/authSlice'
import { mergeCartAsync } from '@/lib/features/cart/cartSlice'
import { loginUser, registerUser } from '@/lib/auth'

const AuthModal = ({ tab = 'login', onClose, onSuccess }) => {
  const [activeTab, setActiveTab] = useState(tab)
  const [loading, setLoading] = useState(false)
  const [formValues, setFormValues] = useState({
    username: '',
    password: '',
    first_name: '',
    last_name: '',
    email: '',
    password1: '',
    password2: '',
  })

  const modalRef = useRef(null)
  const firstFieldRef = useRef(null)
  const dispatch = useDispatch()

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  useEffect(() => {
    firstFieldRef.current?.focus()
  }, [activeTab])

  const handleBackdropClick = (event) => {
    if (modalRef.current && !modalRef.current.contains(event.target)) {
      onClose()
    }
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormValues((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setLoading(true)

    try {
      if (activeTab === 'login') {
        const data = await loginUser({ username: formValues.username, password: formValues.password })
        dispatch(setAuth({
          user: { username: formValues.username }, // Assuming user info from response or minimal
          accessToken: data.access,
          refreshToken: data.refresh,
        }))
        // Merge guest cart after login
        dispatch(mergeCartAsync())
        toast.success('Logged in successfully')
        onSuccess?.('login')
        onClose()
        return
      }

      await registerUser({
        username: formValues.username,
        email: formValues.email,
        first_name: formValues.first_name,
        last_name: formValues.last_name,
        password1: formValues.password1,
        password2: formValues.password2,
      })

      toast.success('Account created successfully. You can now log in.')
      setActiveTab('login')
      setFormValues((current) => ({
        ...current,
        password: '',
        password1: '',
        password2: '',
      }))
    } catch (error) {
      toast.error(error.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      className="fixed inset-0 z-[60] flex min-h-screen items-center justify-center bg-slate-950/20 px-4 py-5 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      onMouseDown={handleBackdropClick}
    >
      <div
        ref={modalRef}
        className="w-full max-w-[400px] bg-white rounded-[32px] shadow-2xl border border-slate-100 overflow-hidden relative"
      >
        {/* Header */}
        <div className="absolute top-6 right-6 z-10">
          <button
            type="button"
            onClick={onClose}
            className="p-2 bg-slate-50 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-full transition-all active:scale-90"
          >
            <XIcon size={18} />
          </button>
        </div>

        <div className="p-8 sm:p-10">
          <div className="mb-8">
            <h2 id="auth-modal-title" className="text-2xl font-bold text-slate-900 tracking-tight">
              {activeTab === 'login' ? 'Welcome back' : 'Create account'}
            </h2>
            <p className="text-sm text-slate-500 mt-1 font-medium">
              {activeTab === 'login' ? 'Please enter your details to sign in.' : 'Join gocart and start shopping.'}
            </p>
          </div>

          {/* Tab Switcher */}
          <div className="flex p-1 bg-slate-50 rounded-2xl mb-8 border border-slate-100">
            <button
              onClick={() => setActiveTab('login')}
              className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${activeTab === 'login' ? 'bg-white text-slate-900 shadow-sm shadow-slate-200/50' : 'text-slate-400 hover:text-slate-600'}`}
            >
              Login
            </button>
            <button
              onClick={() => setActiveTab('register')}
              className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${activeTab === 'register' ? 'bg-white text-slate-900 shadow-sm shadow-slate-200/50' : 'text-slate-400 hover:text-slate-600'}`}
            >
              Register
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {activeTab === 'register' && (
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">First Name</label>
                  <input
                    ref={firstFieldRef}
                    name="first_name"
                    value={formValues.first_name}
                    onChange={handleChange}
                    className="w-full rounded-2xl border border-slate-100 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 outline-none focus:bg-white focus:border-green-500 transition-all placeholder:text-slate-300"
                    placeholder="John"
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Last Name</label>
                  <input
                    name="last_name"
                    value={formValues.last_name}
                    onChange={handleChange}
                    className="w-full rounded-2xl border border-slate-100 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 outline-none focus:bg-white focus:border-green-500 transition-all placeholder:text-slate-300"
                    placeholder="Doe"
                    required
                  />
                </div>
              </div>
            )}

            {activeTab === 'register' && (
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Email</label>
                <input
                  name="email"
                  type="email"
                  value={formValues.email}
                  onChange={handleChange}
                  className="w-full rounded-2xl border border-slate-100 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 outline-none focus:bg-white focus:border-green-500 transition-all placeholder:text-slate-300"
                  placeholder="you@email.com"
                  required
                />
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Username</label>
              <input
                ref={activeTab === 'login' ? firstFieldRef : undefined}
                name="username"
                value={formValues.username}
                onChange={handleChange}
                className="w-full rounded-2xl border border-slate-100 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 outline-none focus:bg-white focus:border-green-500 transition-all placeholder:text-slate-300"
                placeholder="username"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Password</label>
              <input
                name={activeTab === 'register' ? 'password1' : 'password'}
                type="password"
                value={activeTab === 'register' ? formValues.password1 : formValues.password}
                onChange={handleChange}
                className="w-full rounded-2xl border border-slate-100 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 outline-none focus:bg-white focus:border-green-500 transition-all placeholder:text-slate-300"
                placeholder="••••••••"
                required
              />
            </div>

            {activeTab === 'register' && (
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Confirm Password</label>
                <input
                  name="password2"
                  type="password"
                  value={formValues.password2}
                  onChange={handleChange}
                  className="w-full rounded-2xl border border-slate-100 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 outline-none focus:bg-white focus:border-green-500 transition-all placeholder:text-slate-300"
                  placeholder="••••••••"
                  required
                />
              </div>
            )}

            <div className="pt-4">
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-slate-900 text-white py-4 rounded-full text-sm font-bold shadow-lg shadow-slate-900/10 hover:bg-slate-800 hover:shadow-xl hover:shadow-slate-900/20 active:scale-95 disabled:opacity-50 disabled:active:scale-100 transition-all uppercase tracking-widest"
              >
                {loading ? 'Processing...' : activeTab === 'login' ? 'Sign In' : 'Create Account'}
              </button>
            </div>

            <p className="text-center text-[10px] text-slate-400 font-bold uppercase tracking-wider">
              {activeTab === 'login' ? 'Forgot Password?' : 'Already have an account?'}
            </p>
          </form>
        </div>
      </div>
    </div>
  )
}

export default AuthModal

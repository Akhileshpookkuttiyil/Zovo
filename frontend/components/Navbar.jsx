'use client'
import { Search, ShoppingCart, User, LogOut } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { clearAuth } from "@/lib/features/auth/authSlice";
import { clearCart } from "@/lib/features/cart/cartSlice";
import { logoutUser } from "@/lib/auth";
import AuthModal from "@/components/AuthModal";

const Navbar = () => {

    const router = useRouter();
    const dispatch = useDispatch();

    const [search, setSearch] = useState('')
    const [showAuthModal, setShowAuthModal] = useState(false)
    const [authTab, setAuthTab] = useState('login')
    const cartCount = useSelector(state => state.cart.total)
    const { isAuthenticated, user, isLoading } = useSelector(state => state.auth)

    const handleSearch = (e) => {
        e.preventDefault()
        router.push(`/shop?search=${search}`)
    }

    const handleLogout = () => {
        logoutUser()
        dispatch(clearAuth())
        dispatch(clearCart())
        router.refresh()
    }

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-50">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="group flex items-center gap-1">
            <span className="text-3xl font-black text-slate-900 tracking-tighter">
              <span className="text-green-600 group-hover:text-green-500 transition-colors">go</span>cart
            </span>
            <div className="h-1.5 w-1.5 rounded-full bg-green-600 mt-2"></div>
            <span className="ml-2 rounded-full bg-slate-900 px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-white">Plus</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-10">
            <div className="flex items-center gap-8 border-r border-slate-100 pr-10">
              <Link href="/" className="text-xs font-bold uppercase tracking-widest text-slate-500 hover:text-slate-900 transition-colors">Home</Link>
              <Link href="/shop" className="text-xs font-bold uppercase tracking-widest text-slate-500 hover:text-slate-900 transition-colors">Shop</Link>
              <Link href="/about" className="text-xs font-bold uppercase tracking-widest text-slate-500 hover:text-slate-900 transition-colors">About</Link>
              <Link href="/contact" className="text-xs font-bold uppercase tracking-widest text-slate-500 hover:text-slate-900 transition-colors">Support</Link>
            </div>

            <div className="flex items-center gap-6">
              <form onSubmit={handleSearch} className="relative group">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-green-600 transition-colors" size={16} />
                <input 
                  type="text" 
                  placeholder="Search products..." 
                  className="w-48 xl:w-64 rounded-full bg-slate-50 border border-transparent py-2.5 pl-10 pr-4 text-xs font-medium text-slate-900 outline-none transition-all focus:bg-white focus:border-green-100 focus:ring-4 focus:ring-green-500/5 placeholder:text-slate-400"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </form>

              <Link href="/cart" className="relative group p-2">
                <ShoppingCart size={20} className="text-slate-700 group-hover:text-slate-900 transition-colors" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-slate-900 text-[10px] font-bold text-white ring-2 ring-white">
                    {cartCount}
                  </span>
                )}
              </Link>

              <div className="h-6 w-[1px] bg-slate-100"></div>

              {isLoading ? (
                <div className="h-8 w-8 animate-pulse rounded-full bg-slate-100"></div>
              ) : isAuthenticated ? (
                <div className="flex items-center gap-4">
                  <Link href="/profile" className="flex items-center gap-2 group">
                    <div className="h-9 w-9 rounded-full bg-slate-50 flex items-center justify-center border border-slate-100 group-hover:border-green-200 transition-all">
                      <User size={16} className="text-slate-600 group-hover:text-slate-900" />
                    </div>
                    <span className="text-xs font-bold text-slate-700 group-hover:text-slate-900">{user?.username}</span>
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-all"
                    title="Logout"
                  >
                    <LogOut size={18} />
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => { setAuthTab('login'); setShowAuthModal(true) }}
                    className="px-5 py-2.5 text-xs font-bold text-slate-600 hover:text-slate-900 transition-colors"
                  >
                    LOGIN
                  </button>
                  <button
                    onClick={() => { setAuthTab('register'); setShowAuthModal(true) }}
                    className="rounded-full bg-slate-900 px-6 py-2.5 text-xs font-bold text-white shadow-lg shadow-slate-900/10 hover:bg-slate-800 hover:shadow-xl hover:shadow-slate-900/20 active:scale-95 transition-all uppercase tracking-widest"
                  >
                    Sign Up
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Navigation Toggle */}
          <div className="flex items-center gap-5 lg:hidden">
            <Link href="/cart" className="relative p-2">
              <ShoppingCart size={22} className="text-slate-700" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-slate-900 text-[10px] font-bold text-white ring-2 ring-white">
                  {cartCount}
                </span>
              )}
            </Link>
            {isAuthenticated ? (
              <button onClick={handleLogout} className="p-2 bg-slate-50 rounded-full text-slate-600">
                <LogOut size={18} />
              </button>
            ) : (
              <button
                onClick={() => { setAuthTab('login'); setShowAuthModal(true) }}
                className="bg-slate-900 px-6 py-2.5 text-[10px] font-bold text-white rounded-full uppercase tracking-widest active:scale-95"
              >
                Login
              </button>
            )}
          </div>
        </div>
      </div>

      {showAuthModal && (
        <AuthModal
          tab={authTab}
          onClose={() => setShowAuthModal(false)}
          onSuccess={() => {}}
        />
      )}
    </nav>
  )
}

export default Navbar
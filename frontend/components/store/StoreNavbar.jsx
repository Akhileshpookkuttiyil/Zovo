'use client'
import { BellIcon, LogOutIcon, MenuIcon, SearchIcon, UserIcon, ExternalLinkIcon } from "lucide-react"
import { useDispatch, useSelector } from "react-redux"
import { clearAuth } from "@/lib/features/auth/authSlice"
import { useRouter } from "next/navigation"
import { logoutUser } from "@/lib/auth"
import Link from "next/link"

const StoreNavbar = () => {
    const dispatch = useDispatch()
    const router = useRouter()
    const user = useSelector(state => state.auth.user)

    const handleLogout = () => {
        logoutUser()
        dispatch(clearAuth())
        router.push('/')
    }

    return (
        <header className="h-20 bg-white border-b border-slate-100 px-6 lg:px-10 flex items-center justify-between sticky top-0 z-40">
            {/* Mobile Menu Toggle */}
            <button className="lg:hidden p-2 text-slate-500 hover:bg-slate-50 rounded-xl transition-all">
                <MenuIcon size={20} />
            </button>

            {/* Dashboard Search */}
            <div className="hidden md:flex items-center gap-3 bg-slate-50 border border-transparent px-4 py-2.5 rounded-2xl focus-within:bg-white focus-within:border-slate-100 transition-all w-96 group">
                <SearchIcon size={18} className="text-slate-400 group-focus-within:text-slate-900 transition-colors" />
                <input 
                    type="text" 
                    placeholder="Search orders, products..." 
                    className="bg-transparent border-none outline-none text-xs font-medium text-slate-900 w-full placeholder:text-slate-400"
                />
            </div>

            {/* Global Actions */}
            <div className="flex items-center gap-4">
                <Link 
                    href="/shop" 
                    className="hidden sm:flex items-center gap-2 px-4 py-2 bg-slate-50 text-slate-600 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-900 hover:text-white transition-all group"
                >
                    View Store <ExternalLinkIcon size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>

                <div className="h-8 w-[1px] bg-slate-100 mx-2"></div>

                <div className="flex items-center gap-4">
                    <div className="text-right hidden sm:block">
                        <p className="text-xs font-bold text-slate-900">{user?.username || 'Store Manager'}</p>
                        <p className="text-[10px] font-medium text-slate-400 uppercase tracking-widest">Verified Seller</p>
                    </div>
                    <div className="h-10 w-10 rounded-2xl bg-green-600 flex items-center justify-center text-white shadow-lg shadow-green-600/20">
                        <UserIcon size={20} />
                    </div>
                    <button 
                        onClick={handleLogout}
                        className="p-2.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-all"
                        title="Sign Out"
                    >
                        <LogOutIcon size={20} />
                    </button>
                </div>
            </div>
        </header>
    )
}

export default StoreNavbar
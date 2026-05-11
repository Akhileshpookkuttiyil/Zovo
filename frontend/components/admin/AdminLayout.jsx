'use client'
import { useEffect, useState } from "react"
import Loading from "../Loading"
import Link from "next/link"
import { ArrowRightIcon, ShieldCheckIcon } from "lucide-react"
import AdminNavbar from "./AdminNavbar"
import AdminSidebar from "./AdminSidebar"

const AdminLayout = ({ children }) => {

    const [isAdmin, setIsAdmin] = useState(false)
    const [loading, setLoading] = useState(true)

    const fetchIsAdmin = async () => {
        // In a real app, verify against backend
        setIsAdmin(true)
        setLoading(false)
    }

    useEffect(() => {
        fetchIsAdmin()
    }, [])

    if (loading) return <Loading />

    if (!isAdmin) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center text-center px-6 bg-slate-50">
                <div className="bg-white p-12 rounded-[40px] shadow-sm border border-slate-100 max-w-md">
                    <div className="h-16 w-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6">
                        <ShieldCheckIcon size={32} className="text-red-500" />
                    </div>
                    <h1 className="text-2xl font-black text-slate-900 tracking-tighter">Access Denied</h1>
                    <p className="text-sm text-slate-500 mt-2 font-medium">You don't have the required permissions to access the management console.</p>
                    <Link href="/" className="inline-flex items-center gap-2 bg-slate-900 text-white mt-8 px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-slate-800 transition-all">
                        Back to Store <ArrowRightIcon size={14} />
                    </Link>
                </div>
            </div>
        )
    }

    return (
        <div className="flex h-screen bg-slate-50 overflow-hidden">
            <AdminSidebar />
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
                <AdminNavbar />
                <main className="flex-1 overflow-y-auto no-scrollbar p-6 lg:p-10">
                    <div className="max-w-7xl mx-auto">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    )
}

export default AdminLayout
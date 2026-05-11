'use client'
import { useEffect, useState } from "react"
import Loading from "../Loading"
import Link from "next/link"
import { ArrowRightIcon, StoreIcon } from "lucide-react"
import SellerNavbar from "./StoreNavbar"
import SellerSidebar from "./StoreSidebar"

const StoreLayout = ({ children }) => {
    const [isSeller, setIsSeller] = useState(false)
    const [loading, setLoading] = useState(true)

    const fetchIsSeller = async () => {
        // In a real app, verify against backend
        setIsSeller(true)
        setLoading(false)
    }

    useEffect(() => {
        fetchIsSeller()
    }, [])

    if (loading) return <Loading />

    if (!isSeller) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center text-center px-6 bg-slate-50">
                <div className="bg-white p-12 rounded-[40px] shadow-sm border border-slate-100 max-w-md">
                    <div className="h-16 w-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
                        <StoreIcon size={32} className="text-green-600" />
                    </div>
                    <h1 className="text-2xl font-black text-slate-900 tracking-tighter">Seller Access Required</h1>
                    <p className="text-sm text-slate-500 mt-2 font-medium">You need an active seller account to access the vendor dashboard.</p>
                    <Link href="/create-store" className="inline-flex items-center gap-2 bg-green-600 text-white mt-8 px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-green-700 transition-all shadow-lg shadow-green-600/20">
                        Register as Seller <ArrowRightIcon size={14} />
                    </Link>
                </div>
            </div>
        )
    }

    return (
        <div className="flex h-screen bg-slate-50 overflow-hidden">
            <SellerSidebar />
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
                <SellerNavbar />
                <main className="flex-1 overflow-y-auto no-scrollbar p-6 lg:p-10">
                    <div className="max-w-7xl mx-auto">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    )
}

export default StoreLayout
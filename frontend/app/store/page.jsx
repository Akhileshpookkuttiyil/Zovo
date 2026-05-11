'use client'
import { apiClient } from "@/lib/api-client"
import Loading from "@/components/Loading"
import { 
    CircleDollarSignIcon, 
    ShoppingBasketIcon, 
    PackageIcon, 
    TrendingUpIcon, 
    TrendingDownIcon,
    ArrowUpRightIcon,
    AlertCircleIcon,
    CheckCircle2Icon
} from "lucide-react"
import { useEffect, useState } from "react"
import Link from "next/link"

export default function StoreDashboard() {
    const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || '$'
    const [loading, setLoading] = useState(true)
    const [dashboardData, setDashboardData] = useState({
        products: 0,
        revenue: 0,
        orders: 0,
        recentOrders: [],
        lowStockItems: []
    })

    const stats = [
        { title: 'Store Revenue', value: `${currency}4,820`, trend: '+15.4%', isUp: true, icon: CircleDollarSignIcon, color: 'bg-green-50 text-green-600' },
        { title: 'Monthly Orders', value: '124', trend: '+5.2%', isUp: true, icon: PackageIcon, color: 'bg-blue-50 text-blue-600' },
        { title: 'Conversion Rate', value: '3.2%', trend: '-0.4%', isUp: false, icon: TrendingUpIcon, color: 'bg-orange-50 text-orange-600' },
        { title: 'Live Products', value: '42', trend: '+2', isUp: true, icon: ShoppingBasketIcon, color: 'bg-purple-50 text-purple-600' },
    ]

    const fetchDashboardData = async () => {
        try {
            // Mocking for production look
            setDashboardData({
                products: 42,
                revenue: 4820,
                orders: 124,
                recentOrders: [
                    { id: '#ORD-8920', customer: 'John Doe', amount: '$89.00', status: 'Processing' },
                    { id: '#ORD-8919', customer: 'Jane Smith', amount: '$120.00', status: 'Shipped' },
                    { id: '#ORD-8918', customer: 'Robert Brown', amount: '$45.00', status: 'Delivered' },
                ],
                lowStockItems: [
                    { name: 'Ultra Wireless Buds', stock: 3 },
                    { name: 'Smart Watch Series 5', stock: 1 },
                ]
            })
        } catch (error) {
            console.error('Failed to fetch store dashboard data', error);
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchDashboardData()
    }, [])

    if (loading) return <Loading />

    return (
        <div className="space-y-10">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-black text-slate-900 tracking-tighter">Vendor Overview</h1>
                    <p className="text-sm text-slate-500 mt-1 font-medium">Manage your store inventory, orders, and track your business growth.</p>
                </div>
                <div className="flex gap-3">
                    <Link href="/store/add-product" className="px-6 py-3 bg-slate-900 text-white rounded-full text-xs font-bold uppercase tracking-widest hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/10">
                        Add New Product
                    </Link>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                    <div key={index} className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-md transition-all group">
                        <div className="flex items-center justify-between mb-4">
                            <div className={`p-3 rounded-2xl ${stat.color}`}>
                                <stat.icon size={24} />
                            </div>
                            <div className={`flex items-center gap-1 text-[10px] font-black uppercase tracking-wider ${stat.isUp ? 'text-green-600' : 'text-red-500'}`}>
                                {stat.trend}
                            </div>
                        </div>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{stat.title}</p>
                        <h3 className="text-2xl font-black text-slate-900 tracking-tight">{stat.value}</h3>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Active Orders */}
                <div className="lg:col-span-8 bg-white rounded-[40px] border border-slate-100 shadow-sm overflow-hidden">
                    <div className="p-8 border-b border-slate-50 flex items-center justify-between">
                        <h3 className="text-lg font-black text-slate-900 tracking-tight">Active Orders</h3>
                        <Link href="/store/orders" className="text-xs font-bold text-green-600 hover:text-green-700 uppercase tracking-widest transition-colors">Manage Orders</Link>
                    </div>
                    <div className="p-8 space-y-6">
                        {dashboardData.recentOrders.map((order) => (
                            <div key={order.id} className="flex items-center justify-between p-4 bg-slate-50/50 rounded-3xl border border-slate-100/50 hover:border-green-100 transition-all group">
                                <div className="flex items-center gap-4">
                                    <div className="h-12 w-12 bg-white rounded-2xl flex items-center justify-center text-slate-900 font-black text-xs border border-slate-100 shadow-sm">
                                        {order.id.split('-')[1]}
                                    </div>
                                    <div>
                                        <p className="text-xs font-black text-slate-900">{order.id}</p>
                                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{order.customer}</p>
                                    </div>
                                </div>
                                <div className="text-right flex items-center gap-6">
                                    <div>
                                        <p className="text-sm font-black text-slate-900">{order.amount}</p>
                                        <span className={`text-[8px] font-black uppercase tracking-[0.2em] ${
                                            order.status === 'Processing' ? 'text-blue-500' : 'text-green-500'
                                        }`}>{order.status}</span>
                                    </div>
                                    <button className="p-2 text-slate-300 hover:text-slate-900 transition-all">
                                        <ArrowUpRightIcon size={18} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Sidebar Alerts */}
                <div className="lg:col-span-4 space-y-8">
                    {/* Low Stock Alert */}
                    <div className="bg-orange-50 rounded-[40px] p-8 border border-orange-100">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-2 bg-orange-100 text-orange-600 rounded-xl">
                                <AlertCircleIcon size={18} />
                            </div>
                            <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">Inventory Alerts</h3>
                        </div>
                        <div className="space-y-4">
                            {dashboardData.lowStockItems.map((item, idx) => (
                                <div key={idx} className="flex items-center justify-between">
                                    <p className="text-xs font-bold text-slate-600 truncate max-w-[150px]">{item.name}</p>
                                    <span className="text-[10px] font-black text-orange-600 bg-orange-100 px-2 py-0.5 rounded-full uppercase tracking-widest">Only {item.stock} left</span>
                                </div>
                            ))}
                        </div>
                        <Link href="/store/manage-product" className="mt-8 flex items-center justify-center py-4 bg-orange-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-orange-700 transition-all active:scale-95">
                            Restock Items
                        </Link>
                    </div>

                    {/* Quick Checklist */}
                    <div className="bg-slate-900 rounded-[40px] p-8 text-white">
                        <h3 className="text-sm font-black uppercase tracking-widest mb-6">Daily Checklist</h3>
                        <div className="space-y-4">
                            <div className="flex items-center gap-3 opacity-100">
                                <CheckCircle2Icon size={16} className="text-green-500" />
                                <span className="text-xs font-bold tracking-wide">Sync inventory items</span>
                            </div>
                            <div className="flex items-center gap-3 opacity-60">
                                <div className="h-4 w-4 rounded-full border-2 border-white/20"></div>
                                <span className="text-xs font-bold tracking-wide">Ship pending orders</span>
                            </div>
                            <div className="flex items-center gap-3 opacity-60">
                                <div className="h-4 w-4 rounded-full border-2 border-white/20"></div>
                                <span className="text-xs font-bold tracking-wide">Review customer feedback</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
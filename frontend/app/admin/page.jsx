'use client'
import { apiClient } from "@/lib/api-client"
import Loading from "@/components/Loading"
import { 
    CircleDollarSignIcon, 
    ShoppingBasketIcon, 
    StoreIcon, 
    TagsIcon, 
    TrendingUpIcon, 
    TrendingDownIcon,
    MoreHorizontalIcon,
    ExternalLinkIcon
} from "lucide-react"
import { useEffect, useState } from "react"
import Link from "next/link"

export default function AdminDashboard() {
    const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || '$'
    const [loading, setLoading] = useState(true)
    const [dashboardData, setDashboardData] = useState({
        products: 0,
        revenue: 0,
        orders: 0,
        stores: 0,
        recentOrders: [],
    })

    const stats = [
        { title: 'Total Revenue', value: `${currency}12,500`, trend: '+12.5%', isUp: true, icon: CircleDollarSignIcon, color: 'bg-green-50 text-green-600' },
        { title: 'Total Orders', value: '458', trend: '+8.2%', isUp: true, icon: TagsIcon, color: 'bg-blue-50 text-blue-600' },
        { title: 'Active Products', value: '1,240', trend: '-2.4%', isUp: false, icon: ShoppingBasketIcon, color: 'bg-orange-50 text-orange-600' },
        { title: 'Total Stores', value: '84', trend: '+4.1%', isUp: true, icon: StoreIcon, color: 'bg-purple-50 text-purple-600' },
    ]

    const fetchDashboardData = async () => {
        try {
            // Mocking for production look
            setDashboardData({
                products: 1240,
                revenue: 12500,
                orders: 458,
                stores: 84,
                recentOrders: [
                    { id: '#ORD-7482', customer: 'Alex Johnson', date: 'Oct 24, 2025', amount: '$124.00', status: 'Delivered' },
                    { id: '#ORD-7481', customer: 'Sarah Miller', date: 'Oct 24, 2025', amount: '$89.50', status: 'Processing' },
                    { id: '#ORD-7480', customer: 'Michael Chen', date: 'Oct 23, 2025', amount: '$240.00', status: 'Shipped' },
                    { id: '#ORD-7479', customer: 'Emma Wilson', date: 'Oct 23, 2025', amount: '$45.00', status: 'Delivered' },
                    { id: '#ORD-7478', customer: 'James Brown', date: 'Oct 22, 2025', amount: '$112.00', status: 'Cancelled' },
                ],
            })
        } catch (error) {
            console.error('Failed to fetch dashboard data', error);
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
            <div>
                <h1 className="text-3xl font-black text-slate-900 tracking-tighter">Dashboard Overview</h1>
                <p className="text-sm text-slate-500 mt-1 font-medium">Welcome back, here's what's happening with your platform today.</p>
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
                                {stat.isUp ? <TrendingUpIcon size={12} /> : <TrendingDownIcon size={12} />}
                                {stat.trend}
                            </div>
                        </div>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{stat.title}</p>
                        <h3 className="text-2xl font-black text-slate-900 tracking-tight">{stat.value}</h3>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Recent Orders Table */}
                <div className="lg:col-span-2 bg-white rounded-[40px] border border-slate-100 shadow-sm overflow-hidden flex flex-col">
                    <div className="p-8 border-b border-slate-50 flex items-center justify-between">
                        <h3 className="text-lg font-black text-slate-900 tracking-tight">Recent Orders</h3>
                        <Link href="/admin/orders" className="text-xs font-bold text-green-600 hover:text-green-700 uppercase tracking-widest transition-colors">View All</Link>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-slate-50/50">
                                    <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Order ID</th>
                                    <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Customer</th>
                                    <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Amount</th>
                                    <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Status</th>
                                    <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {dashboardData.recentOrders.map((order) => (
                                    <tr key={order.id} className="hover:bg-slate-50/30 transition-colors group">
                                        <td className="px-8 py-5 text-xs font-black text-slate-900">{order.id}</td>
                                        <td className="px-8 py-5">
                                            <p className="text-xs font-bold text-slate-700">{order.customer}</p>
                                            <p className="text-[10px] text-slate-400 font-medium">{order.date}</p>
                                        </td>
                                        <td className="px-8 py-5 text-xs font-black text-slate-900">{order.amount}</td>
                                        <td className="px-8 py-5">
                                            <span className={`text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-full ${
                                                order.status === 'Delivered' ? 'bg-green-50 text-green-600' :
                                                order.status === 'Processing' ? 'bg-blue-50 text-blue-600' :
                                                order.status === 'Cancelled' ? 'bg-red-50 text-red-500' :
                                                'bg-orange-50 text-orange-600'
                                            }`}>
                                                {order.status}
                                            </span>
                                        </td>
                                        <td className="px-8 py-5 text-right">
                                            <button className="p-2 text-slate-300 hover:text-slate-900 transition-all">
                                                <MoreHorizontalIcon size={18} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Quick Actions & Store Health */}
                <div className="space-y-8">
                    <div className="bg-slate-900 rounded-[40px] p-8 text-white">
                        <h3 className="text-lg font-black tracking-tight mb-6">Quick Actions</h3>
                        <div className="space-y-3">
                            <button className="w-full flex items-center justify-between p-4 bg-white/10 hover:bg-white/20 rounded-2xl transition-all group">
                                <span className="text-xs font-bold uppercase tracking-widest">Add New Coupon</span>
                                <ExternalLinkIcon size={16} className="text-white/40 group-hover:text-white" />
                            </button>
                            <button className="w-full flex items-center justify-between p-4 bg-white/10 hover:bg-white/20 rounded-2xl transition-all group">
                                <span className="text-xs font-bold uppercase tracking-widest">Review Store Apps</span>
                                <ExternalLinkIcon size={16} className="text-white/40 group-hover:text-white" />
                            </button>
                            <button className="w-full flex items-center justify-between p-4 bg-white/10 hover:bg-white/20 rounded-2xl transition-all group">
                                <span className="text-xs font-bold uppercase tracking-widest">Platform Settings</span>
                                <ExternalLinkIcon size={16} className="text-white/40 group-hover:text-white" />
                            </button>
                        </div>
                    </div>

                    <div className="bg-white rounded-[40px] p-8 border border-slate-100 shadow-sm">
                        <h3 className="text-lg font-black text-slate-900 tracking-tight mb-6">Store Health</h3>
                        <div className="space-y-6">
                            <div>
                                <div className="flex justify-between items-center mb-2">
                                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Server Uptime</span>
                                    <span className="text-xs font-black text-slate-900">99.9%</span>
                                </div>
                                <div className="h-1.5 w-full bg-slate-50 rounded-full overflow-hidden">
                                    <div className="h-full bg-green-500 w-[99.9%]"></div>
                                </div>
                            </div>
                            <div>
                                <div className="flex justify-between items-center mb-2">
                                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">API Response</span>
                                    <span className="text-xs font-black text-slate-900">120ms</span>
                                </div>
                                <div className="h-1.5 w-full bg-slate-50 rounded-full overflow-hidden">
                                    <div className="h-full bg-blue-500 w-[85%]"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
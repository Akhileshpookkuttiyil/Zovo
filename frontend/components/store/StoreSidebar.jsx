'use client'
import { usePathname } from "next/navigation"
import { 
    HomeIcon, 
    LayoutListIcon, 
    SquarePenIcon, 
    SquarePlusIcon, 
    SettingsIcon,
    BarChart3Icon,
    PackageIcon
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { useSelector } from "react-redux"

const StoreSidebar = () => {
    const pathname = usePathname()
    const user = useSelector(state => state.auth.user)

    const groups = [
        {
            title: "Store Overview",
            links: [
                { name: 'Dashboard', href: '/store', icon: HomeIcon },
                { name: 'Performance', href: '/store/analytics', icon: BarChart3Icon },
            ]
        },
        {
            title: "Inventory",
            links: [
                { name: 'All Products', href: '/store/manage-product', icon: PackageIcon },
                { name: 'Add Product', href: '/store/add-product', icon: SquarePlusIcon },
            ]
        },
        {
            title: "Sales",
            links: [
                { name: 'Orders', href: '/store/orders', icon: LayoutListIcon },
            ]
        }
    ]

    return (
        <aside className="hidden lg:flex w-72 flex-col bg-white border-r border-slate-100 h-full">
            <div className="p-8">
                <Link href="/" className="flex items-center gap-1">
                    <span className="text-2xl font-black text-slate-900 tracking-tighter">
                        <span className="text-green-600">go</span>cart
                    </span>
                    <div className="h-1 w-1 rounded-full bg-green-600 mt-1.5"></div>
                </Link>
            </div>

            <nav className="flex-1 px-4 py-4 space-y-8 overflow-y-auto no-scrollbar">
                {groups.map((group, idx) => (
                    <div key={idx}>
                        <h3 className="px-4 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-4">
                            {group.title}
                        </h3>
                        <div className="space-y-1">
                            {group.links.map((link) => {
                                const isActive = pathname === link.href;
                                return (
                                    <Link 
                                        key={link.href} 
                                        href={link.href} 
                                        className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold transition-all ${
                                            isActive 
                                                ? 'bg-green-600 text-white shadow-lg shadow-green-600/20' 
                                                : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                                        }`}
                                    >
                                        <link.icon size={18} className={isActive ? 'text-white' : 'text-slate-400'} />
                                        <span className="tracking-wide">{link.name}</span>
                                        {isActive && (
                                            <div className="ml-auto h-1.5 w-1.5 rounded-full bg-white"></div>
                                        )}
                                    </Link>
                                )
                            })}
                        </div>
                    </div>
                ))}
            </nav>

            <div className="p-6 border-t border-slate-50">
                <Link 
                    href="/store/settings" 
                    className="flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold text-slate-500 hover:text-slate-900 hover:bg-slate-50 transition-all"
                >
                    <SettingsIcon size={18} className="text-slate-400" />
                    <span>Store Settings</span>
                </Link>
            </div>
        </aside>
    )
}

export default StoreSidebar
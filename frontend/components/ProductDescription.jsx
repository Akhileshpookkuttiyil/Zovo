'use client'
import { ArrowRight, StarIcon, CheckCircle2Icon } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useState } from "react"

const ProductDescription = ({ product }) => {
    const [selectedTab, setSelectedTab] = useState('Description')

    return (
        <div className="py-24 border-t border-slate-100">
            {/* Tabs */}
            <div className="flex gap-8 border-b border-slate-100 mb-12">
                {['Description', 'Reviews'].map((tab) => (
                    <button 
                        key={tab}
                        onClick={() => setSelectedTab(tab)}
                        className={`pb-4 text-sm font-bold uppercase tracking-widest transition-all relative ${
                            selectedTab === tab ? 'text-slate-900' : 'text-slate-400 hover:text-slate-600'
                        }`}
                    >
                        {tab}
                        {selectedTab === tab && (
                            <div className="absolute bottom-0 left-0 w-full h-0.5 bg-green-600 rounded-full animate-in fade-in slide-in-from-bottom-1"></div>
                        )}
                    </button>
                ))}
            </div>

            {/* Content Area */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                <div className="lg:col-span-8">
                    {/* Description */}
                    {selectedTab === "Description" && (
                        <div className="prose prose-slate max-w-none">
                            <p className="text-lg text-slate-500 font-medium leading-relaxed">
                                {product.description || "The product is built to high standards of quality and performance. It features a modern design and advanced technology to ensure a great user experience."}
                            </p>
                            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-8">
                                <div className="space-y-4">
                                    <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest">Key Features</h4>
                                    <ul className="space-y-3">
                                        {['Premium Build Quality', 'Energy Efficient', 'Modern Design', 'Universal Compatibility'].map((item, i) => (
                                            <li key={i} className="flex items-center gap-3 text-xs font-bold text-slate-500 uppercase tracking-widest">
                                                <CheckCircle2Icon size={14} className="text-green-500" />
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div className="space-y-4">
                                    <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest">In the Box</h4>
                                    <ul className="space-y-3">
                                        {['Main Unit', 'Charging Cable', 'User Manual', 'Warranty Card'].map((item, i) => (
                                            <li key={i} className="flex items-center gap-3 text-xs font-bold text-slate-500 uppercase tracking-widest">
                                                <div className="h-1.5 w-1.5 rounded-full bg-slate-200"></div>
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Reviews */}
                    {selectedTab === "Reviews" && (
                        <div className="space-y-12">
                            {product.reviews && product.reviews.length > 0 ? (
                                product.reviews.map((item, index) => (
                                    <div key={index} className="flex gap-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
                                        <div className="h-12 w-12 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 font-bold border border-slate-100 overflow-hidden shrink-0">
                                            {item.user.image ? <Image src={item.user.image} alt={item.user.name} width={48} height={48} /> : item.user.name.charAt(0)}
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex items-center justify-between mb-2">
                                                <h4 className="text-sm font-black text-slate-900 tracking-tight">{item.user.name}</h4>
                                                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{new Date(item.createdAt).toLocaleDateString()}</span>
                                            </div>
                                            <div className="flex items-center gap-1 mb-4">
                                                {Array(5).fill('').map((_, i) => (
                                                    <StarIcon key={i} size={12} className={i < item.rating ? 'text-amber-400 fill-amber-400' : 'text-slate-100 fill-slate-100'} />
                                                ))}
                                            </div>
                                            <p className="text-sm text-slate-500 font-medium leading-relaxed max-w-2xl">{item.comment}</p>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="py-12 bg-slate-50 rounded-[32px] border border-slate-100 flex flex-col items-center justify-center text-center px-6">
                                    <div className="h-12 w-12 bg-white rounded-full flex items-center justify-center shadow-sm mb-4">
                                        <StarIcon size={20} className="text-slate-200" />
                                    </div>
                                    <h4 className="text-sm font-bold text-slate-900 uppercase tracking-widest">No reviews yet</h4>
                                    <p className="text-xs text-slate-400 mt-1 font-medium">Be the first to share your experience with this product.</p>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* Seller Sidebar */}
                <div className="lg:col-span-4">
                    <div className="bg-slate-900 rounded-[40px] p-8 text-white sticky top-28">
                        <span className="text-[10px] font-bold text-green-500 uppercase tracking-widest mb-2 block">Verified Seller</span>
                        <div className="flex items-center gap-4 mb-8">
                            <div className="h-14 w-14 rounded-2xl bg-white/10 flex items-center justify-center border border-white/10 p-2 overflow-hidden">
                                {product.store?.logo ? <Image src={product.store.logo} alt={product.store.name} width={40} height={40} /> : <div className="font-black text-green-500">S</div>}
                            </div>
                            <div>
                                <h3 className="text-lg font-black tracking-tight">{product.store?.name || "Official Store"}</h3>
                                <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Since 2024</p>
                            </div>
                        </div>
                        <p className="text-xs font-medium text-white/60 leading-relaxed mb-8">
                            This store is a verified partner committed to providing premium quality products and exceptional customer service.
                        </p>
                        <Link 
                            href={`/shop?store=${product.store?.id}`} 
                            className="flex items-center justify-center gap-2 w-full py-4 bg-white text-slate-900 rounded-full text-xs font-black uppercase tracking-widest hover:bg-slate-50 transition-all active:scale-95"
                        >
                            Visit Store <ArrowRight size={14} />
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ProductDescription
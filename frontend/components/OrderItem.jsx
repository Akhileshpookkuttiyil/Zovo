'use client'
import Image from "next/image";
import { CheckCircle2Icon, PackageIcon, TruckIcon, StarIcon } from "lucide-react";
import { useSelector } from "react-redux";
import { useState } from "react";
import RatingModal from "./RatingModal";

const OrderItem = ({ order }) => {
    const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || '$';
    const [ratingModal, setRatingModal] = useState(null);
    const { ratings } = useSelector(state => state.rating);

    const getStatusStyles = (status) => {
        const s = status.toLowerCase();
        if (s.includes('delivered')) return 'bg-green-50 text-green-600 border-green-100';
        if (s.includes('ship')) return 'bg-blue-50 text-blue-600 border-blue-100';
        if (s.includes('process')) return 'bg-orange-50 text-orange-600 border-orange-100';
        return 'bg-slate-50 text-slate-500 border-slate-100';
    }

    const getStatusIcon = (status) => {
        const s = status.toLowerCase();
        if (s.includes('delivered')) return <CheckCircle2Icon size={14} />;
        if (s.includes('ship')) return <TruckIcon size={14} />;
        return <PackageIcon size={14} />;
    }

    return (
        <div className="bg-white rounded-[32px] border border-slate-100 shadow-sm overflow-hidden mb-8 hover:shadow-md transition-all group">
            {/* Order Header */}
            <div className="px-8 py-5 bg-slate-50/50 border-b border-slate-50 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-6">
                    <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">Order ID</p>
                        <p className="text-sm font-black text-slate-900 tracking-tight">#{order.id.slice(-8).toUpperCase()}</p>
                    </div>
                    <div className="h-8 w-[1px] bg-slate-200"></div>
                    <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">Date Placed</p>
                        <p className="text-sm font-bold text-slate-600">{new Date(order.created).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
                    </div>
                </div>
                <div className={`flex items-center gap-2 px-4 py-1.5 rounded-full border text-[10px] font-black uppercase tracking-widest ${getStatusStyles(order.status)}`}>
                    {getStatusIcon(order.status)}
                    {order.status.replace(/_/g, ' ')}
                </div>
            </div>

            {/* Order Content */}
            <div className="p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-8 space-y-6">
                    {order.items.map((item, index) => (
                        <div key={index} className="flex gap-6 items-center group/item">
                            <div className="h-24 w-24 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-center p-4 group-hover/item:scale-105 transition-transform duration-500">
                                {item.product_image ? (
                                    <Image src={item.product_image} alt={item.product_name} width={80} height={80} className="object-contain h-full w-full" />
                                ) : (
                                    <PackageIcon size={24} className="text-slate-200" />
                                )}
                            </div>
                            <div className="flex-1">
                                <h4 className="text-sm font-black text-slate-900 tracking-tight mb-1">{item.product_name}</h4>
                                <div className="flex items-center gap-3 text-xs font-bold text-slate-400 uppercase tracking-widest">
                                    <span>{currency}{item.unit_price}</span>
                                    <span>×</span>
                                    <span>{item.quantity} units</span>
                                </div>
                                
                                <div className="mt-4">
                                    {ratings.find(r => order.id === r.orderId && item.product === r.productId) ? (
                                        <div className="flex gap-1">
                                            {[...Array(5)].map((_, i) => (
                                                <StarIcon key={i} size={10} className={i < ratings.find(r => order.id === r.orderId && item.product === r.productId).rating ? 'text-amber-400 fill-amber-400' : 'text-slate-100'} />
                                            ))}
                                        </div>
                                    ) : (
                                        <button 
                                            onClick={() => setRatingModal({ orderId: order.id, productId: item.product })}
                                            className={`text-[10px] font-black text-green-600 uppercase tracking-widest hover:text-green-700 transition-colors ${order.status.toLowerCase() !== "delivered" && 'hidden'}`}
                                        >
                                            Rate this product
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="lg:col-span-4 bg-slate-50/50 rounded-3xl p-6 border border-slate-100/50">
                    <div className="mb-6">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Shipping Address</p>
                        {order.shipping_address ? (
                            <div className="text-xs font-medium text-slate-600 leading-relaxed">
                                <p className="font-bold text-slate-900 mb-1">{order.shipping_address.full_name}</p>
                                <p>{order.shipping_address.address_line1}</p>
                                <p>{order.shipping_address.city}, {order.shipping_address.state} {order.shipping_address.zip_code}</p>
                            </div>
                        ) : (
                            <p className="text-xs italic text-slate-400">Digital Product / No Address</p>
                        )}
                    </div>
                    <div className="pt-6 border-t border-slate-100">
                        <div className="flex justify-between items-center">
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total Amount</span>
                            <span className="text-lg font-black text-slate-900">{currency}{order.total}</span>
                        </div>
                    </div>
                </div>
            </div>
            {ratingModal && <RatingModal ratingModal={ratingModal} setRatingModal={setRatingModal} />}
        </div>
    )
}

export default OrderItem
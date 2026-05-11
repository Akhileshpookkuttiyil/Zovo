'use client'

import { smartAddToCart } from "@/lib/features/cart/cartSlice";
import { StarIcon, ShieldCheckIcon, TruckIcon, RefreshCcwIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Image from "next/image";
import Counter from "./Counter";
import { useDispatch, useSelector } from "react-redux";

const ProductDetails = ({ product }) => {
    const productId = product.id;
    const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || '$';
    const cart = useSelector(state => state.cart.cartItems);
    const dispatch = useDispatch();
    const router = useRouter();

    const [mainImage, setMainImage] = useState(product.images[0]);
    const rating = Math.round(product.average_rating || 0);

    const addToCartHandler = () => {
        dispatch(smartAddToCart(productId))
    }

    return (
        <div className="flex flex-col lg:flex-row gap-16">
            {/* Left: Image Gallery */}
            <div className="flex-1 flex flex-col-reverse lg:flex-row gap-6">
                <div className="flex lg:flex-col gap-4">
                    {product.images.map((image, index) => (
                        <button 
                            key={index} 
                            onClick={() => setMainImage(image)} 
                            className={`relative aspect-square w-20 lg:w-24 rounded-2xl overflow-hidden border-2 transition-all ${mainImage === image ? 'border-green-600 bg-green-50' : 'border-slate-100 bg-slate-50 hover:border-slate-300'}`}
                        >
                            <Image src={image} alt={`Thumbnail ${index}`} fill className="p-3 object-contain" />
                        </button>
                    ))}
                </div>
                <div className="flex-1 relative aspect-square bg-slate-50 rounded-[48px] border border-slate-100 flex items-center justify-center p-12 group overflow-hidden">
                    <Image 
                        src={mainImage} 
                        alt={product.name} 
                        width={500} 
                        height={500} 
                        className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-700 ease-out" 
                    />
                    {product.discount_price && (
                        <div className="absolute top-8 right-8 bg-slate-900 text-white text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-widest shadow-xl">
                            Special Offer
                        </div>
                    )}
                </div>
            </div>

            {/* Right: Product Info */}
            <div className="flex-1 max-w-xl">
                <div className="mb-8">
                    <div className="flex items-center gap-2 mb-4">
                        <span className="text-[10px] font-black text-green-600 uppercase tracking-[0.2em] bg-green-50 px-3 py-1 rounded-full">{product.category?.name || 'Gadgets'}</span>
                        <div className="flex items-center gap-1.5 ml-2">
                            <div className="flex">
                                {[...Array(5)].map((_, i) => (
                                    <StarIcon key={i} size={12} className={i < rating ? 'text-amber-400 fill-amber-400' : 'text-slate-200 fill-slate-200'} />
                                ))}
                            </div>
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">({product.average_rating || 0})</span>
                        </div>
                    </div>
                    <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tighter leading-[1.1] mb-6">
                        {product.name}
                    </h1>
                    <div className="flex items-baseline gap-4">
                        <span className="text-4xl font-black text-slate-900">{currency}{product.price}</span>
                        {product.mrp && (
                            <span className="text-xl font-bold text-slate-300 line-through">{currency}{product.mrp}</span>
                        )}
                    </div>
                </div>

                <p className="text-slate-500 font-medium leading-relaxed mb-10">
                    Experience the next level of innovation with the {product.name}. Designed for those who demand excellence in every detail. Built with premium materials and cutting-edge technology.
                </p>

                <div className="space-y-8">
                    <div className="flex flex-wrap items-center gap-6">
                        {cart[productId] && (
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Quantity</label>
                                <Counter productId={productId} />
                            </div>
                        )}
                        <div className="flex-1 min-w-[200px] pt-5">
                            <button 
                                onClick={() => !cart[productId] ? addToCartHandler() : router.push('/cart')} 
                                className="w-full bg-slate-900 text-white py-5 rounded-full font-black text-sm uppercase tracking-[0.2em] shadow-2xl shadow-slate-900/20 hover:bg-slate-800 hover:shadow-slate-900/30 active:scale-[0.98] transition-all"
                            >
                                {!cart[productId] ? 'Add to Cart' : 'Checkout Now'}
                            </button>
                        </div>
                    </div>

                    {/* Features List */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-10 border-t border-slate-100">
                        <div className="flex items-center gap-3">
                            <div className="p-2.5 bg-slate-50 text-slate-400 rounded-2xl group-hover:bg-green-50 group-hover:text-green-600 transition-colors">
                                <TruckIcon size={18} />
                            </div>
                            <span className="text-xs font-bold text-slate-600 uppercase tracking-widest">Free Shipping</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="p-2.5 bg-slate-50 text-slate-400 rounded-2xl group-hover:bg-green-50 group-hover:text-green-600 transition-colors">
                                <ShieldCheckIcon size={18} />
                            </div>
                            <span className="text-xs font-bold text-slate-600 uppercase tracking-widest">2 Year Warranty</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="p-2.5 bg-slate-50 text-slate-400 rounded-2xl group-hover:bg-green-50 group-hover:text-green-600 transition-colors">
                                <RefreshCcwIcon size={18} />
                            </div>
                            <span className="text-xs font-bold text-slate-600 uppercase tracking-widest">30 Day Returns</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="p-2.5 bg-slate-50 text-slate-400 rounded-2xl group-hover:bg-green-50 group-hover:text-green-600 transition-colors">
                                <ShieldCheckIcon size={18} />
                            </div>
                            <span className="text-xs font-bold text-slate-600 uppercase tracking-widest">Secure Checkout</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ProductDetails
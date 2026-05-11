'use client'
import Counter from "@/components/Counter";
import OrderSummary from "@/components/OrderSummary";
import PageTitle from "@/components/PageTitle";
import { smartDeleteItemFromCart } from "@/lib/features/cart/cartSlice";
import { Trash2Icon } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Link from "next/link";

export default function Cart() {

    const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || '$';
    
    const { cartItems } = useSelector(state => state.cart);
    const products = useSelector(state => state.product.list);

    const dispatch = useDispatch();

    const [cartArray, setCartArray] = useState([]);
    const [totalPrice, setTotalPrice] = useState(0);

    const createCartArray = () => {
        setTotalPrice(0);
        const cartArray = [];
        for (const [key, value] of Object.entries(cartItems)) {
            const product = products.find(product => String(product.id) === String(key));
            if (product) {
                cartArray.push({
                    ...product,
                    quantity: value,
                });
                setTotalPrice(prev => prev + product.price * value);
            }
        }
        setCartArray(cartArray);
    }

    const handleDeleteItemFromCart = (productId) => {
        dispatch(smartDeleteItemFromCart(productId))
    }

    useEffect(() => {
        if (products.length > 0) {
            createCartArray();
        }
    }, [cartItems, products]);

    return cartArray.length > 0 ? (
        <div className="min-h-screen mx-6 py-12">
            <div className="max-w-7xl mx-auto">
                <PageTitle heading="Shopping Cart" text={`${cartArray.length} items in your bag`} />

                <div className="flex items-start justify-between gap-12 max-lg:flex-col mt-10">
                    <div className="flex-1 w-full overflow-x-auto no-scrollbar">
                        <table className="w-full border-separate border-spacing-y-4">
                            <thead>
                                <tr className="text-left text-[10px] font-bold text-slate-400 uppercase tracking-widest px-4">
                                    <th className="pb-4 pl-4">Product Details</th>
                                    <th className="pb-4 text-center">Quantity</th>
                                    <th className="pb-4 text-center">Subtotal</th>
                                    <th className="pb-4 text-right pr-4 max-md:hidden">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {cartArray.map((item, index) => (
                                    <tr key={index} className="bg-white border border-slate-50 shadow-sm rounded-[24px] overflow-hidden group">
                                        <td className="py-6 pl-4 rounded-l-[24px] border-y border-l border-slate-100">
                                            <div className="flex gap-6 items-center">
                                                <div className="flex-shrink-0 bg-slate-50 p-2 rounded-2xl border border-slate-100 group-hover:scale-105 transition-transform duration-300">
                                                    <Image 
                                                        src={item.images[0]} 
                                                        className="h-16 w-16 object-contain" 
                                                        alt={item.name} 
                                                        width={64} 
                                                        height={64} 
                                                    />
                                                </div>
                                                <div className="space-y-1">
                                                    <p className="text-sm font-bold text-slate-900 line-clamp-1">{item.name}</p>
                                                    <p className="text-[10px] font-bold text-green-600 uppercase tracking-widest">{item.category_name || 'Electronics'}</p>
                                                    <p className="text-xs font-medium text-slate-500">{currency}{item.price}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="py-6 text-center border-y border-slate-100">
                                            <div className="flex justify-center">
                                                <Counter productId={item.id} />
                                            </div>
                                        </td>
                                        <td className="py-6 text-center border-y border-slate-100">
                                            <p className="text-sm font-bold text-slate-900">
                                                {currency}{(item.price * item.quantity).toLocaleString()}
                                            </p>
                                        </td>
                                        <td className="py-6 text-right pr-4 rounded-r-[24px] border-y border-r border-slate-100 max-md:hidden">
                                            <button 
                                                onClick={() => handleDeleteItemFromCart(item.id)} 
                                                className="p-3 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all active:scale-90"
                                                title="Remove Item"
                                            >
                                                <Trash2Icon size={20} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <div className="w-full lg:sticky lg:top-24">
                        <OrderSummary totalPrice={totalPrice} items={cartArray} />
                    </div>
                </div>
            </div>
        </div>
    ) : (
        <div className="min-h-[70vh] flex flex-col items-center justify-center text-center p-6">
            <div className="bg-slate-50 p-10 rounded-full mb-8">
                <Image src="/assets/empty-cart.svg" width={120} height={120} alt="Empty Cart" className="opacity-40" />
            </div>
            <h1 className="text-3xl font-bold text-slate-900 mb-4">Your cart is feeling light</h1>
            <p className="text-slate-500 max-w-sm mb-10 text-sm leading-relaxed">
                Looks like you haven't added anything to your cart yet. Explore our latest gadgets and find something you'll love.
            </p>
            <Link 
                href="/shop" 
                className="bg-slate-900 text-white px-10 py-4 rounded-full font-bold text-sm hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/10 active:scale-95 uppercase tracking-widest"
            >
                Start Shopping
            </Link>
        </div>
    )
}
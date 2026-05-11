'use client'
import { smartAddToCart, smartRemoveFromCart } from "@/lib/features/cart/cartSlice";
import { useDispatch, useSelector } from "react-redux";

const Counter = ({ productId }) => {

    const { cartItems } = useSelector(state => state.cart);

    const dispatch = useDispatch();

    const addToCartHandler = () => {
        dispatch(smartAddToCart(productId))
    }

    const removeFromCartHandler = () => {
        dispatch(smartRemoveFromCart(productId))
    }

    return (
        <div className="inline-flex items-center gap-4 bg-slate-50 border border-slate-100 rounded-xl px-2 py-1 shadow-sm">
            <button 
                onClick={removeFromCartHandler} 
                className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-slate-900 hover:bg-white rounded-lg transition-all active:scale-90 font-bold text-lg select-none"
            >
                −
            </button>
            <p className="min-w-[20px] text-center font-bold text-slate-900 text-sm">
                {cartItems[productId]}
            </p>
            <button 
                onClick={addToCartHandler} 
                className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-slate-900 hover:bg-white rounded-lg transition-all active:scale-90 font-bold text-lg select-none"
            >
                +
            </button>
        </div>
    )
}

export default Counter
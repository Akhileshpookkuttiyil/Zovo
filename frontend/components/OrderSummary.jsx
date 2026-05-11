import { PlusIcon, SquarePenIcon, XIcon } from 'lucide-react';
import React, { useState } from 'react'
import AddressModal from './AddressModal';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { apiClient } from '@/lib/api-client';
import { clearCart } from '@/lib/features/cart/cartSlice';

const OrderSummary = ({ totalPrice, items }) => {

    const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || '$';

    const router = useRouter();
    const dispatch = useDispatch();

    const addressList = useSelector(state => state.address.list);
    const { isAuthenticated } = useSelector(state => state.auth);

    const [paymentMethod, setPaymentMethod] = useState('COD');
    const [selectedAddress, setSelectedAddress] = useState(null);
    const [showAddressModal, setShowAddressModal] = useState(false);
    const [couponCodeInput, setCouponCodeInput] = useState('');
    const [coupon, setCoupon] = useState('');

    const handleCouponCode = async (event) => {
        event.preventDefault();
        
    }

    const handlePlaceOrder = async (e) => {
        e.preventDefault();

        if (!isAuthenticated) {
            toast.error('Please login to place an order');
            return;
        }

        if (!selectedAddress) {
            toast.error('Please select a shipping address');
            return;
        }

        try {
            await apiClient('/checkout/', {
                method: 'POST',
                body: {
                    shipping_address: selectedAddress.id,
                    billing_address: selectedAddress.id, // Using same for now
                    payment_method: paymentMethod
                }
            });

            dispatch(clearCart());
            toast.success('Order placed successfully!');
            router.push('/orders');
        } catch (error) {
            toast.error(error.message || 'Failed to place order');
        }
    }

    return (
        <div className='w-full max-w-lg lg:max-w-[360px] bg-white border border-slate-100 shadow-sm rounded-[32px] p-8'>
            <h2 className='text-lg font-bold text-slate-900 mb-6 uppercase tracking-wider'>Order Summary</h2>
            
            <div className='space-y-6'>
                <div>
                    <p className='text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 pl-1'>Payment Method</p>
                    <div className='grid grid-cols-2 gap-3'>
                        <label className={`flex items-center justify-center p-3 rounded-2xl border-2 transition-all cursor-pointer ${paymentMethod === 'COD' ? 'border-green-500 bg-green-50 text-green-700' : 'border-slate-100 text-slate-500'}`}>
                            <input type="radio" name="payment" onChange={() => setPaymentMethod('COD')} checked={paymentMethod === 'COD'} className='hidden' />
                            <span className='text-xs font-bold'>COD</span>
                        </label>
                        <label className={`flex items-center justify-center p-3 rounded-2xl border-2 transition-all cursor-pointer ${paymentMethod === 'STRIPE' ? 'border-green-500 bg-green-50 text-green-700' : 'border-slate-100 text-slate-500'}`}>
                            <input type="radio" name="payment" onChange={() => setPaymentMethod('STRIPE')} checked={paymentMethod === 'STRIPE'} className='hidden' />
                            <span className='text-xs font-bold'>Stripe</span>
                        </label>
                    </div>
                </div>

                <div className='py-6 border-y border-slate-50'>
                    <p className='text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 pl-1'>Shipping Address</p>
                    {
                        selectedAddress ? (
                            <div className='flex items-center justify-between bg-slate-50 p-4 rounded-2xl border border-slate-100 group'>
                                <div className='flex-1 pr-4'>
                                    <p className='text-xs font-bold text-slate-900 mb-0.5'>{selectedAddress.full_name}</p>
                                    <p className='text-[11px] text-slate-500 line-clamp-1'>{selectedAddress.address_line1}, {selectedAddress.city}</p>
                                </div>
                                <button 
                                    onClick={() => setSelectedAddress(null)} 
                                    className='p-2 text-slate-400 hover:text-slate-900 transition-colors'
                                >
                                    <SquarePenIcon size={16} />
                                </button>
                            </div>
                        ) : (
                            <div className='space-y-3'>
                                {
                                    addressList.length > 0 && (
                                        <select 
                                            className='w-full bg-slate-50 border border-slate-100 p-3.5 text-xs font-medium text-slate-700 rounded-2xl outline-none focus:border-green-200 transition-all appearance-none cursor-pointer' 
                                            onChange={(e) => setSelectedAddress(addressList[e.target.value])} 
                                        >
                                            <option value="">Choose saved address</option>
                                            {
                                                addressList.map((address, index) => (
                                                    <option key={index} value={index}>{address.full_name}, {address.city}</option>
                                                ))
                                            }
                                        </select>
                                    )
                                }
                                <button 
                                    className='flex items-center gap-2 text-green-600 text-xs font-bold hover:text-green-700 transition-colors pl-1' 
                                    onClick={() => setShowAddressModal(true)} 
                                >
                                    <PlusIcon size={14} /> Add New Address
                                </button>
                            </div>
                        )
                    }
                </div>

                <div className='space-y-4'>
                    <div className='flex justify-between items-center text-sm'>
                        <span className='text-slate-500'>Subtotal</span>
                        <span className='font-bold text-slate-900'>{currency}{totalPrice.toLocaleString()}</span>
                    </div>
                    <div className='flex justify-between items-center text-sm'>
                        <span className='text-slate-500'>Shipping</span>
                        <span className='font-bold text-green-600 uppercase text-[10px]'>Free</span>
                    </div>
                    {coupon && (
                        <div className='flex justify-between items-center text-sm'>
                            <span className='text-slate-500'>Coupon ({coupon.code.toUpperCase()})</span>
                            <span className='font-bold text-red-500'>-{currency}{(coupon.discount / 100 * totalPrice).toFixed(2)}</span>
                        </div>
                    )}

                    {!coupon ? (
                        <form onSubmit={e => toast.promise(handleCouponCode(e), { loading: 'Checking...' })} className='flex gap-2 pt-2'>
                            <input 
                                onChange={(e) => setCouponCodeInput(e.target.value)} 
                                value={couponCodeInput} 
                                type="text" 
                                placeholder='Promo code' 
                                className='flex-1 bg-slate-50 border border-slate-100 p-3 text-xs font-medium rounded-xl outline-none focus:border-slate-300' 
                            />
                            <button className='bg-slate-900 text-white px-5 text-xs font-bold rounded-xl hover:bg-slate-800 transition-all uppercase'>Apply</button>
                        </form>
                    ) : (
                        <div className='flex items-center justify-between bg-green-50 px-4 py-2 rounded-xl text-[10px] font-bold text-green-700'>
                            <span>COUPON APPLIED</span>
                            <button onClick={() => setCoupon('')} className='p-1 hover:bg-green-100 rounded-md transition-colors'>
                                <XIcon size={14} />
                            </button>
                        </div>
                    )}
                </div>

                <div className='pt-6 border-t border-slate-50 flex justify-between items-end'>
                    <div className='space-y-1'>
                        <p className='text-[10px] font-bold text-slate-400 uppercase tracking-widest'>Total Amount</p>
                        <p className='text-2xl font-bold text-slate-900'>
                            {currency}{coupon ? (totalPrice - (coupon.discount / 100 * totalPrice)).toFixed(2) : totalPrice.toLocaleString()}
                        </p>
                    </div>
                </div>

                <button 
                    onClick={e => toast.promise(handlePlaceOrder(e), { loading: 'Processing order...' })} 
                    className='w-full bg-slate-900 text-white py-4 rounded-full text-sm font-bold shadow-lg shadow-slate-900/10 hover:bg-slate-800 hover:shadow-xl hover:shadow-slate-900/20 active:scale-95 transition-all uppercase tracking-widest'
                >
                    Place Order
                </button>
            </div>

            {showAddressModal && <AddressModal setShowAddressModal={setShowAddressModal} />}
        </div>
    )
}

export default OrderSummary
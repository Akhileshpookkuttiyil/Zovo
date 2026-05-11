'use client'
import { StarIcon } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const ProductCard = ({ product }) => {

    const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || '$'
    const rating = Math.round(product.average_rating || 0);

    return (
        <Link href={`/product/${product.id}`} className='group block'>
            <div className='relative aspect-square rounded-[32px] bg-slate-50 border border-slate-100 overflow-hidden flex items-center justify-center p-8 transition-all duration-500 group-hover:shadow-2xl group-hover:shadow-slate-200/50 group-hover:-translate-y-1'>
                {product.images && product.images.length > 0 ? (
                    <Image 
                        width={400} 
                        height={400} 
                        className='h-full w-full object-contain group-hover:scale-110 transition-transform duration-700 ease-out' 
                        src={product.images[0]} 
                        alt={product.name} 
                    />
                ) : (
                    <div className='text-[10px] font-bold text-slate-300 uppercase tracking-widest'>No Image</div>
                )}
                
                {product.discount_price && (
                    <div className='absolute top-4 left-4 bg-slate-900 text-white text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-widest shadow-lg'>
                        Sale
                    </div>
                )}

                {/* Hover Quick Action */}
                <div className='absolute bottom-4 left-1/2 -translate-x-1/2 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 w-[80%]'>
                    <div className='bg-white/90 backdrop-blur-md border border-white/50 py-2.5 rounded-2xl text-center text-[10px] font-black text-slate-900 uppercase tracking-widest shadow-xl'>
                        View Details
                    </div>
                </div>
            </div>

            <div className='mt-5 px-1'>
                <div className='flex justify-between items-end gap-4'>
                    <div className='flex-1 min-w-0'>
                        <h3 className='text-sm font-bold text-slate-900 truncate tracking-tight mb-1'>
                            {product.name}
                        </h3>
                        <div className='flex items-center gap-2'>
                            <div className='flex items-center'>
                                {Array(5).fill('').map((_, index) => (
                                    <StarIcon 
                                        key={index} 
                                        size={10} 
                                        className={index < rating ? 'text-amber-400 fill-amber-400' : 'text-slate-200 fill-slate-200'} 
                                    />
                                ))}
                            </div>
                            <span className='text-[10px] text-slate-400 font-bold uppercase tracking-widest'>({product.average_rating || 0})</span>
                        </div>
                    </div>
                    <div className='text-right'>
                        <p className='text-sm font-black text-slate-900'>
                            {currency}{product.price}
                        </p>
                    </div>
                </div>
            </div>
        </Link>
    )
}

export default ProductCard
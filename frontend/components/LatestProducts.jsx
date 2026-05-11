'use client'
import React from 'react'
import Title from './Title'
import ProductCard from './ProductCard'
import { useSelector } from 'react-redux'
import Link from 'next/link'

const LatestProducts = () => {

    const displayQuantity = 4
    const products = useSelector(state => state.product.list)

    return (
        <div className='max-w-7xl mx-auto px-6 py-24'>
            <div className='flex items-end justify-between mb-12'>
                <div>
                    <span className='text-[10px] font-bold text-green-600 uppercase tracking-[0.2em] mb-2 block'>New Arrivals</span>
                    <h2 className='text-3xl font-black text-slate-900 tracking-tighter'>Latest Products</h2>
                </div>
                <Link href='/shop' className='text-xs font-bold text-slate-400 hover:text-slate-900 transition-colors uppercase tracking-widest border-b border-slate-100 pb-1'>
                    View Collection
                </Link>
            </div>

            <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10'>
                {products.slice().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, displayQuantity).map((product, index) => (
                    <ProductCard key={index} product={product} />
                ))}
            </div>
        </div>
    )
}

export default LatestProducts
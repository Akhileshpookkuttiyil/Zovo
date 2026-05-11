'use client'
import Title from './Title'
import ProductCard from './ProductCard'
import { useSelector } from 'react-redux'
import Link from 'next/link'

const BestSelling = () => {

    const displayQuantity = 8
    const products = useSelector(state => state.product.list)

    return (
        <div className='max-w-7xl mx-auto px-6 py-24 border-t border-slate-50'>
            <div className='flex items-end justify-between mb-12'>
                <div>
                    <span className='text-[10px] font-bold text-green-600 uppercase tracking-[0.2em] mb-2 block'>Popular Choice</span>
                    <h2 className='text-3xl font-black text-slate-900 tracking-tighter'>Best Selling</h2>
                </div>
                <Link href='/shop' className='text-xs font-bold text-slate-400 hover:text-slate-900 transition-colors uppercase tracking-widest border-b border-slate-100 pb-1'>
                    View All
                </Link>
            </div>

            <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-12'>
                {products.slice().sort((a, b) => (b.average_rating || 0) - (a.average_rating || 0)).slice(0, displayQuantity).map((product, index) => (
                    <ProductCard key={index} product={product} />
                ))}
            </div>
        </div>
    )
}

export default BestSelling
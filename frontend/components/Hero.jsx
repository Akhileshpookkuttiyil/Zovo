'use client'
import { assets } from '@/assets/assets'
import { ArrowRightIcon, ChevronRightIcon } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import CategoriesMarquee from './CategoriesMarquee'

const Hero = () => {

    const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || '$'

    return (
        <div className='mx-auto max-w-7xl px-6 py-10'>
            <div className='grid grid-cols-1 lg:grid-cols-12 gap-8'>
                {/* Main Feature */}
                <div className='lg:col-span-8 relative bg-slate-50 rounded-[48px] overflow-hidden group min-h-[500px] flex items-center'>
                    <div className='relative z-10 p-10 sm:p-20 max-w-2xl'>
                        <div className='inline-flex items-center gap-2 bg-white/80 backdrop-blur-md border border-white/50 px-4 py-2 rounded-full shadow-sm mb-8 animate-fade-in'>
                            <span className='flex h-2 w-2 rounded-full bg-green-500 animate-pulse'></span>
                            <span className='text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500'>New Collection 2025</span>
                        </div>
                        
                        <h1 className='text-5xl sm:text-7xl font-black text-slate-900 leading-[0.95] tracking-tighter mb-8'>
                            Innovate your <br/>
                            <span className='text-green-600'>lifestyle.</span>
                        </h1>
                        
                        <p className='text-lg text-slate-500 font-medium mb-10 max-w-md leading-relaxed'>
                            Discover a curated selection of world-class gadgets designed to elevate your daily routine.
                        </p>

                        <div className='flex flex-wrap gap-4 items-center'>
                            <button className='bg-slate-900 text-white px-10 py-5 rounded-full font-bold text-sm hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/20 active:scale-95 uppercase tracking-widest'>
                                Explore Shop
                            </button>
                            <div className='flex items-center gap-3 px-6 py-5 rounded-full bg-white border border-slate-100'>
                                <span className='text-xs font-bold text-slate-400 uppercase tracking-widest'>Starts at</span>
                                <span className='text-lg font-black text-slate-900'>{currency}249</span>
                            </div>
                        </div>
                    </div>

                    <div className='absolute bottom-0 right-0 w-full h-full pointer-events-none overflow-hidden'>
                         <Image 
                            className='absolute bottom-0 -right-20 lg:right-0 w-[600px] h-auto object-contain transition-transform duration-1000 ease-out group-hover:scale-105 group-hover:-translate-x-4' 
                            src={assets.hero_model_img} 
                            alt="Hero Model" 
                        />
                    </div>
                </div>

                {/* Side Features */}
                <div className='lg:col-span-4 flex flex-col gap-8'>
                    <div className='flex-1 relative bg-slate-900 rounded-[40px] p-8 overflow-hidden group'>
                        <div className='relative z-10'>
                            <span className='text-[10px] font-bold text-green-500 uppercase tracking-widest mb-2 block'>Limited Edition</span>
                            <h3 className='text-2xl font-bold text-white mb-6 max-w-[160px]'>Premium Sound Experience</h3>
                            <Link href="/shop" className='inline-flex items-center gap-2 text-xs font-bold text-white uppercase tracking-widest border-b border-white/20 pb-1 hover:border-white transition-all'>
                                View Details <ArrowRightIcon size={14} />
                            </Link>
                        </div>
                        <Image className='absolute -bottom-10 -right-10 w-48 opacity-80 group-hover:scale-110 transition-transform duration-700' src={assets.hero_product_img1} alt="Product" />
                    </div>

                    <div className='flex-1 relative bg-green-50 rounded-[40px] p-8 overflow-hidden group border border-green-100'>
                        <div className='relative z-10'>
                            <span className='text-[10px] font-bold text-green-600 uppercase tracking-widest mb-2 block'>Season Sale</span>
                            <h3 className='text-2xl font-bold text-slate-900 mb-6 max-w-[160px]'>Smart Home Solutions</h3>
                            <Link href="/shop" className='inline-flex items-center gap-2 text-xs font-bold text-slate-900 uppercase tracking-widest border-b border-slate-900/10 pb-1 hover:border-slate-900 transition-all'>
                                Shop Now <ArrowRightIcon size={14} />
                            </Link>
                        </div>
                        <Image className='absolute -bottom-10 -right-10 w-48 group-hover:rotate-12 transition-transform duration-700' src={assets.hero_product_img2} alt="Product" />
                    </div>
                </div>
            </div>
            
            <div className='mt-16'>
                <CategoriesMarquee />
            </div>
        </div>
    )
}

export default Hero
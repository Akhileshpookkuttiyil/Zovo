'use client'
import { Suspense, useState } from "react"
import ProductCard from "@/components/ProductCard"
import { MoveLeftIcon, Search } from "lucide-react"
import { useRouter, useSearchParams } from "next/navigation"
import { useSelector } from "react-redux"
import Link from "next/link"

function ShopContent() {
    const searchParams = useSearchParams();
    const search = searchParams.get('search');
    const router = useRouter();

    const products = useSelector(state => state.product.list);
    const [sortBy, setSortBy] = useState('newest');
    const [selectedCategory, setSelectedCategory] = useState('All');

    // Extract unique categories
    const categories = ['All', ...new Set(products.map(p => p.category?.name).filter(Boolean))];

    let filteredProducts = search
        ? products.filter(product =>
            product.name.toLowerCase().includes(search.toLowerCase())
        )
        : products;

    if (selectedCategory !== 'All') {
        filteredProducts = filteredProducts.filter(p => p.category?.name === selectedCategory);
    }

    // Sort products
    const sortedProducts = [...filteredProducts].sort((a, b) => {
        if (sortBy === 'price-low') return a.price - b.price;
        if (sortBy === 'price-high') return b.price - a.price;
        if (sortBy === 'rating') return (b.average_rating || 0) - (a.average_rating || 0);
        return new Date(b.createdAt) - new Date(a.createdAt); // Default: Newest
    });

    const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || '$';

    return (
        <div className="max-w-7xl mx-auto px-6 py-12 min-h-screen">
            {/* Shop Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                <div>
                    <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">
                        <Link href="/" className="hover:text-slate-900 transition-colors">Home</Link>
                        <span>/</span>
                        <span className="text-slate-900">Shop</span>
                    </div>
                    <h1 className="text-4xl font-black text-slate-900 tracking-tighter">
                        {search ? `Results for "${search}"` : 'All Products'}
                    </h1>
                    <p className="text-sm text-slate-500 mt-2 font-medium">
                        Showing {sortedProducts.length} items
                    </p>
                </div>

                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-3 bg-slate-50 border border-slate-100 rounded-2xl px-4 py-2">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Sort by:</span>
                        <select 
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="bg-transparent text-xs font-bold text-slate-900 outline-none cursor-pointer"
                        >
                            <option value="newest">Newest</option>
                            <option value="price-low">Price: Low to High</option>
                            <option value="price-high">Price: High to Low</option>
                            <option value="rating">Highest Rated</option>
                        </select>
                    </div>
                </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-12">
                {/* Sidebar Filters */}
                <aside className="w-full lg:w-64 space-y-10">
                    <div>
                        <h3 className="text-[10px] font-bold text-slate-900 uppercase tracking-[0.2em] mb-6">Categories</h3>
                        <div className="space-y-3">
                            {categories.map((cat) => (
                                <button
                                    key={cat}
                                    onClick={() => setSelectedCategory(cat)}
                                    className={`flex items-center justify-between w-full text-xs font-bold transition-all ${selectedCategory === cat ? 'text-green-600' : 'text-slate-400 hover:text-slate-600'}`}
                                >
                                    <span className="uppercase tracking-widest">{cat}</span>
                                    {selectedCategory === cat && <div className="h-1.5 w-1.5 rounded-full bg-green-600"></div>}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="pt-10 border-t border-slate-100">
                        <h3 className="text-[10px] font-bold text-slate-900 uppercase tracking-[0.2em] mb-6">Availability</h3>
                        <div className="space-y-4">
                            <label className="flex items-center gap-3 cursor-pointer group">
                                <div className="h-5 w-5 rounded-lg border-2 border-slate-100 flex items-center justify-center transition-all group-hover:border-green-500">
                                    <div className="h-2 w-2 rounded-sm bg-green-500 opacity-0 transition-opacity"></div>
                                </div>
                                <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">In Stock</span>
                            </label>
                            <label className="flex items-center gap-3 cursor-pointer group">
                                <div className="h-5 w-5 rounded-lg border-2 border-slate-100 flex items-center justify-center transition-all group-hover:border-green-500">
                                    <div className="h-2 w-2 rounded-sm bg-green-500 opacity-0 transition-opacity"></div>
                                </div>
                                <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">On Sale</span>
                            </label>
                        </div>
                    </div>
                </aside>

                {/* Product Grid */}
                <main className="flex-1">
                    {sortedProducts.length > 0 ? (
                        <div className="grid grid-cols-2 md:grid-cols-2 xl:grid-cols-3 gap-x-6 gap-y-12">
                            {sortedProducts.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center py-20 bg-slate-50 rounded-[40px] border border-slate-100">
                            <div className="h-16 w-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-6">
                                <Search size={24} className="text-slate-200" />
                            </div>
                            <h3 className="text-lg font-bold text-slate-900 tracking-tight">No products found</h3>
                            <p className="text-sm text-slate-400 mt-1">Try adjusting your filters or search terms.</p>
                            <button 
                                onClick={() => { setSelectedCategory('All'); router.push('/shop') }}
                                className="mt-8 text-xs font-bold text-green-600 uppercase tracking-widest hover:text-green-700 transition-colors"
                            >
                                Clear all filters
                            </button>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
}


export default function Shop() {
  return (
    <Suspense fallback={<div>Loading shop...</div>}>
      <ShopContent />
    </Suspense>
  );
}
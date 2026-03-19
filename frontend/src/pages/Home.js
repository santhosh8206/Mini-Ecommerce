import React, { useEffect, useState, useRef } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { getApiUrl } from '../utils/api'
import axios from 'axios'
import useCategories from '../hooks/useCategories'

// ─── Countdown Timer for Deals of the Day ────────────────────────────────────
function CountdownTimer() {
    const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 23, seconds: 45 });

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(prev => {
                if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
                if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
                if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
                return prev;
            });
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const f = (n) => n.toString().padStart(2, '0');

    return (
        <div className="flex items-center gap-1.5 text-gray-600 font-bold ml-4">
            <span className="text-xl">🕒</span>
            <span className="text-[14px]">{f(timeLeft.hours)} : {f(timeLeft.minutes)} : {f(timeLeft.seconds)} Left</span>
        </div>
    );
}

// ─── Hero Carousel ────────────────────────────────────────────────────────────
const BANNERS = [
    '/images/banner_mobile.png',
    '/images/banner_appliances.png',
    '/images/banner_electronics.png',
    '/images/banner_fashion.png',
];

function HeroCarousel() {
    const [current, setCurrent] = useState(0);
    useEffect(() => {
        const t = setInterval(() => setCurrent(c => (c + 1) % BANNERS.length), 4000);
        return () => clearInterval(t);
    }, []);

    return (
        <div className="relative w-full overflow-hidden bg-white shadow-sm ring-1 ring-gray-100 h-[280px]">
            <div className="flex transition-transform duration-700 ease-in-out h-full" style={{ transform: `translateX(-${current * 100}%)` }}>
                {BANNERS.map((img, i) => (
                    <div key={i} className="flex-shrink-0 w-full h-full">
                        <img src={img} alt="banner" className="w-full h-full object-cover" 
                             onError={e => e.target.src = `https://placehold.co/1200x280/2874f0/white?text=Sale+Live+Now+${i+1}`} />
                    </div>
                ))}
            </div>
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {BANNERS.map((_, i) => (
                    <button key={i} onClick={() => setCurrent(i)} className={`w-2 h-2 rounded-full transition-all ${i === current ? 'bg-white w-6' : 'bg-white/40'}`} />
                ))}
            </div>
        </div>
    );
}

// ─── Horizontal Scroll Row ───────────────────────────────────────────────────
function ProductScrollRow({ title, products, showTimer=false, link="/" }) {
    const scrollRef = useRef(null);
    const scroll = (dir) => scrollRef.current?.scrollBy({ left: dir * 300, behavior: 'smooth' });

    if (!products.length) return null;

    return (
        <div className="bg-white rounded-sm shadow-sm overflow-hidden border border-gray-100 mb-4">
            <div className="flex items-center justify-between px-6 pt-4 pb-3 border-b border-gray-50">
                <div className="flex items-center">
                    <h2 className="text-xl font-bold text-gray-900 tracking-tight">{title}</h2>
                    {showTimer && <CountdownTimer />}
                </div>
                <Link to={link}>
                    <button className="bg-[#2874f0] text-white font-bold text-xs px-5 py-2 hover:shadow transition-all rounded-[2px] uppercase">
                        View All
                    </button>
                </Link>
            </div>
            <div className="relative group/row">
                <button onClick={() => scroll(-1)} className="absolute left-0 top-1/2 -translate-y-1/2 bg-white/90 shadow-md p-5 rounded-r-sm z-10 opacity-0 group-hover/row:opacity-100 transition-opacity disabled:opacity-0 hidden lg:block">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24"><path d="M15 19l-7-7 7-7"/></svg>
                </button>
                <div ref={scrollRef} className="flex overflow-x-auto no-scrollbar py-6 px-4 gap-4 scroll-smooth">
                    {products.map(p => (
                        <Link key={p._id} to={`/product/${p._id}`} className="min-w-[210px] w-[210px] p-4 border border-gray-100 rounded-sm hover:shadow-md transition-shadow flex flex-col items-center">
                            <div className="h-40 flex items-center justify-center p-2 mb-3">
                                <img src={p.image} alt={p.name} className="max-h-full max-w-full object-contain hover:scale-110 transition-transform duration-300" 
                                     onError={e => e.target.src = 'https://placehold.co/160x160?text=img'} />
                            </div>
                            <h3 className="text-sm font-bold text-gray-800 text-center line-clamp-1 mb-1">{p.name}</h3>
                            <p className="text-[#388e3c] text-[14px] font-bold">Min. {Math.max(p.discount, 40)}% Off</p>
                            <p className="text-gray-500 text-[13px] font-medium mt-1">₹{p.price.toLocaleString()}</p>
                        </Link>
                    ))}
                </div>
                <button onClick={() => scroll(1)} className="absolute right-0 top-1/2 -translate-y-1/2 bg-white/90 shadow-md p-5 rounded-l-sm z-10 opacity-0 group-hover/row:opacity-100 transition-opacity lg:block hidden">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>
                </button>
            </div>
        </div>
    );
}

// ─── Trends Section (Pink/Themed) ───────────────────────────────────────────
function TrendsSection({ products }) {
    if (!products.length) return null;
    return (
        <div className="rounded shadow-sm overflow-hidden mb-4" style={{ background: 'linear-gradient(135deg, #f9f9f9 0%, #fff0f5 100%)' }}>
            <div className="px-6 py-4 flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-black text-[#e91e8c] italic tracking-tight uppercase">Trends you may like</h2>
                    <p className="text-xs text-[#e91e8c] font-bold opacity-70">Curated specifically for your style</p>
                </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3 p-4">
                {products.slice(0, 6).map(p => (
                    <Link key={p._id} to={`/product/${p._id}`} className="bg-white rounded-sm shadow-sm p-4 border border-pink-50 hover:border-pink-200 transition-colors">
                        <img src={p.image} alt={p.name} className="w-full h-32 object-contain mb-3" />
                        <h4 className="text-xs font-bold text-gray-700 line-clamp-1 truncate uppercase tracking-tighter">{p.brand}</h4>
                        <p className="text-sm font-black text-gray-900 mt-1">₹{p.price.toLocaleString()}</p>
                    </Link>
                ))}
            </div>
        </div>
    );
}

// ─── Main Home Component ─────────────────────────────────────────────────────
export default function Home() {
    const [searchParams] = useSearchParams();
    const [products, setProducts] = useState([]);
    const [counts, setCounts] = useState({ total: 0 });
    const [bestElec, setBestElec] = useState([]);
    const [bestFashion, setBestFashion] = useState([]);
    const [bestHome, setBestHome] = useState([]);
    const [bestBeauty, setBestBeauty] = useState([]);
    const { categories } = useCategories();
    
    const keyword = searchParams.get('keyword');
    const sort = searchParams.get('sort');

    useEffect(() => {
        // Main query (Search/Sort)
        let url = getApiUrl('/products') + '?' + searchParams.toString();
        axios.get(url).then(res => {
            setProducts(res.data.products || []);
            setCounts({ total: res.data.total || 0 });
        });

        // Best categories (Fixed horizontal scrollers)
        if (!keyword && !sort) {
            const fetchCat = (cat, setter) => axios.get(getApiUrl(`/products?category=${cat}&limit=15&sort=rating-desc`))
                                               .then(r => setter(r.data.products || []));
            fetchCat('Electronics', setBestElec);
            fetchCat('Fashion', setBestFashion);
            fetchCat('Home', setBestHome);
            fetchCat('Beauty', setBestBeauty);
        }
    }, [searchParams]);

    return (
        <div className="min-h-screen bg-[#f1f3f6] pt-[120px] pb-12">
            <div className="max-w-[1300px] mx-auto px-4">
                
                {keyword || sort ? (
                    // ── Search View ──
                    <div className="bg-white rounded-sm shadow-sm p-5 border border-gray-100">
                        <div className="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-gray-50 pb-5">
                            <div>
                                <h1 className="text-xl font-black text-gray-900 uppercase tracking-tight">
                                    {keyword ? `Results for "${keyword}"` : 'Discover Products'}
                                </h1>
                                <p className="text-gray-400 text-xs font-bold mt-1 uppercase tracking-widest">
                                    {counts.total.toLocaleString()} ITEMS FOUND
                                </p>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                            {products.length > 0 ? products.map(p => (
                                <ProductCard key={p._id} product={p} flipkart />
                            )) : (
                                <div className="col-span-5 text-center py-24 opacity-50">
                                    <p className="text-5xl mb-4">🔍</p>
                                    <p className="text-lg font-black text-gray-700 uppercase">We couldn't find any results</p>
                                </div>
                            )}
                        </div>
                    </div>
                ) : (
                    // ── Main Home View ──
                    <div className="space-y-4">
                        
                        {/* Section 1: Hero Carousel & Side Ad */}
                        <div className="grid grid-cols-1 lg:grid-cols-6 gap-3">
                            <div className="lg:col-span-5">
                                <HeroCarousel />
                            </div>
                            <div className="hidden lg:block lg:col-span-1 bg-white shadow-sm p-4 text-center border border-gray-100 rounded-sm">
                                <h4 className="text-[11px] font-black text-gray-400 uppercase tracking-widest mb-4">Trending Now</h4>
                                <div className="space-y-4">
                                    <img src="/images/banner_mobile.png" className="w-full h-32 object-cover rounded-sm" />
                                    <p className="text-[10px] font-bold text-gray-700 uppercase">Save up to 40% on Laptops</p>
                                    <button className="w-full bg-[#2874f0] text-white py-2 text-[10px] font-black rounded-sm uppercase">Shop Now</button>
                                </div>
                            </div>
                        </div>

                        {/* Section 2: Deals of the Day */}
                        <ProductScrollRow title="Deals of the Day" products={bestElec} showTimer link="/category/electronics" />

                        {/* Section 3: Beauty & Accessories Row */}
                        <div className="grid grid-cols-1 lg:grid-cols-4 gap-3">
                            <div className="lg:col-span-3">
                                <ProductScrollRow title="Best of Beauty & Grooming" products={bestBeauty} link="/category/beauty" />
                            </div>
                            <div className="lg:col-span-1 bg-white p-5 border border-gray-100 shadow-sm flex flex-col justify-center">
                                <h3 className="text-lg font-black text-gray-900 border-b border-gray-50 pb-3 mb-4 uppercase">Latest Offers</h3>
                                <div className="space-y-4">
                                    <img src="/images/banner_fashion.png" className="w-full h-40 object-cover rounded-sm" />
                                    <p className="text-xs font-medium text-gray-600">The big fashion sale is live! Grab top brands at half price today.</p>
                                    <Link to="/category/fashion" className="block text-center bg-[#2874f0] text-white font-bold py-2 rounded-sm text-xs uppercase">Check Now</Link>
                                </div>
                            </div>
                        </div>

                        {/* Section 4: Trends you may like */}
                        <TrendsSection products={bestFashion} />

                        {/* Section 5: Best of Home & Furniture */}
                        <ProductScrollRow title="Best of Home & Furniture" products={bestHome} link="/category/home" />

                        {/* Large Static Banner */}
                        <div className="rounded shadow-sm overflow-hidden h-[180px]">
                            <img src="/images/banner_electronics.png" className="w-full h-full object-cover" />
                        </div>

                        {/* Section 6: Recommended for you */}
                        <div className="bg-white rounded-sm shadow-sm p-6 border border-gray-100">
                             <div className="flex items-center justify-between mb-8 border-b border-gray-50 pb-5">
                                 <div>
                                     <h2 className="text-2xl font-black text-gray-900 tracking-tight uppercase">Recommended for you</h2>
                                     <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mt-0.5">Products based on your searches</p>
                                 </div>
                                 <Link to="/category/mobiles" className="text-[#2874f0] font-bold uppercase text-[13px] hover:underline">View All Recommendations</Link>
                             </div>
                             <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-5">
                                 {bestElec.slice(0, 12).map(p => (
                                     <Link key={p._id} to={`/product/${p._id}`} className="group flex flex-col items-center">
                                         <div className="h-40 w-full flex items-center justify-center mb-4 group-hover:scale-105 transition-transform duration-300">
                                             <img src={p.image} alt={p.name} className="max-h-full max-w-full object-contain" />
                                         </div>
                                         <h4 className="text-sm font-bold text-gray-800 line-clamp-2 text-center h-10 mb-1">{p.name}</h4>
                                         <p className="text-sm font-black text-gray-900">₹{p.price.toLocaleString()}</p>
                                         <p className="text-[#388e3c] text-[12px] font-bold">Free Delivery</p>
                                     </Link>
                                 ))}
                             </div>
                        </div>

                    </div>
                )}
            </div>
        </div>
    )
}

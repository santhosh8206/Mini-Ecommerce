import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getApiUrl } from '../utils/api'
import axios from 'axios'

export default function StorePage() {
    const { category } = useParams();
    const [catMeta, setCatMeta] = useState(null);
    const [sampleProducts, setSampleProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    const categoryName = category.replace(/-/g, ' ');

    useEffect(() => {
        setLoading(true);
        // Fetch metadata (subcategories and brands)
        axios.get(getApiUrl(`/categories/${encodeURIComponent(categoryName)}`))
            .then(res => {
                setCatMeta(res.data.category);
            })
            .catch(() => {});

        // Fetch a few products to use their images as category representations
        axios.get(getApiUrl(`/products?category=${encodeURIComponent(categoryName)}&limit=25`))
            .then(res => {
                setSampleProducts(res.data.products || []);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, [categoryName]);

    if (loading) {
        return (
            <div className="min-h-screen bg-[#f1f3f6] pt-[120px] pb-12 flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-4 border-[#2874f0] border-t-transparent"></div>
            </div>
        );
    }

    if (!catMeta) {
        return (
            <div className="min-h-screen bg-[#f1f3f6] pt-[120px] pb-12 flex flex-col items-center justify-center">
                <h1 className="text-2xl font-bold text-gray-800">Store Not Found</h1>
                <Link to="/" className="text-[#2874f0] mt-4 font-bold hover:underline">Return to Home</Link>
            </div>
        );
    }

    // Extract all subcategories and some brands for tiles
    const subcategoryNames = catMeta.subcategories?.map(s => s.name) || [];
    const allBrands = catMeta.subcategories
        ? [...new Set(catMeta.subcategories.flatMap(s => s.brands.map(b => b.name)))]
        : [];

    const tiles = [];
    subcategoryNames.forEach(s => tiles.push({ name: s, type: 'subcategory' }));
    allBrands.slice(0, 15).forEach(b => tiles.push({ name: b, type: 'brand' }));

    return (
        <div className="min-h-screen bg-[#f1f3f6] pt-[120px] pb-12">
            <div className="max-w-[1300px] mx-auto px-4">
                
                {/* Store Page Breadcrumb */}
                <div className="bg-white px-4 py-3 mb-4 rounded shadow-sm flex items-center justify-between border-b-[3px] border-[#2874f0]">
                    <h1 className="text-2xl font-black text-gray-800 tracking-tight capitalize">{categoryName} Store</h1>
                    <Link to={`/category/${category}`} className="text-sm font-bold text-[#2874f0] uppercase tracking-widest hover:underline">
                        View All Products
                    </Link>
                </div>

                {/* MAIN STOREFRONT CONTAINER */}
                <div className="w-full bg-white rounded shadow-sm p-4 min-h-[500px]">
                    
                    {/* Top Hero Banners (Flipkart UI Layout) */}
                    <div className="flex flex-col md:flex-row gap-4 mb-8 h-auto md:h-[280px]">
                        
                        {/* Banner 1 (Left Wing) */}
                        <div className="flex-[0.25] h-[200px] md:h-full rounded-2xl overflow-hidden relative cursor-pointer group shadow-sm">
                            <img src={categoryName.toLowerCase() === 'fashion' ? "/images/banner_appliances.png" : "/images/banner_mobile.png"} alt="promo" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                            <div className="absolute top-0 left-0 bg-[#e81d1d] text-white text-[11px] font-black px-4 py-1 rounded-br-xl z-10 uppercase tracking-widest transform -rotate-45 origin-top-left translate-y-6 -translate-x-6 w-36 text-center shadow-md border-b border-red-800">
                                New Launch
                            </div>
                        </div>
                        
                        {/* Center Mega Banner */}
                        <div className="flex-[0.5] h-[200px] md:h-full rounded-2xl overflow-hidden relative flex items-center px-10 cursor-pointer shadow-sm group" style={{background: 'linear-gradient(90deg, #f0f2f5 0%, #ffffff 100%)'}}>
                            <div className="z-10 w-[60%] md:w-1/2">
                                <h2 className="text-3xl md:text-4xl font-black text-[#172337] leading-tight mb-2 tracking-tighter">Deals on bestsellers<br/><span className="text-[#2874f0]">Under ₹449</span></h2>
                                <span className="bg-[#172337] text-white text-xs font-bold px-3 py-1 rounded-tl-lg rounded-br-lg">{categoryName} Collection</span>
                            </div>
                            <div className="absolute right-0 top-0 bottom-0 w-[50%] flex justify-end">
                                <img src="/images/banner_fashion.png" alt="mega" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[800ms] " style={{ maskImage: 'linear-gradient(to right, transparent, black 15%)', WebkitMaskImage: 'linear-gradient(to right, transparent, black 15%)' }} />
                            </div>
                        </div>

                        {/* Banner 3 (Right Wing) */}
                        <div className="flex-[0.25] h-[200px] md:h-full rounded-2xl overflow-hidden relative cursor-pointer group shadow-sm bg-blue-50">
                            <img src="/images/banner_electronics.png" alt="promo" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        </div>
                    </div>

                    {/* Interactive Subcategory / Brand Bubbles */}
                    <div className="px-2">
                        <h3 className="text-xl font-black text-gray-800 mb-6 border-b border-gray-100 pb-2">🛍️ Shop by Categories & Top Brands</h3>
                        <div className="flex flex-wrap gap-4 justify-start pb-8">
                            {tiles.map((tile, i) => {
                                // Find a product that matches this subcategory/brand to steal its image
                                const productMatch = sampleProducts.find(p => p[tile.type] === tile.name) 
                                                  || sampleProducts[i % sampleProducts.length];
                                
                                const imgSrc = productMatch?.image || `https://placehold.co/180x240/f4f7fa/2874f0?text=${encodeURIComponent(tile.name)}`;

                                return (
                                    <Link 
                                        to={`/category/${category}?${tile.type}=${encodeURIComponent(tile.name)}`}
                                        key={i} 
                                        className="w-[120px] md:w-[130px] flex flex-col items-center gap-3 cursor-pointer group"
                                    >
                                        <div className="w-full h-[160px] md:h-[180px] bg-[#f8fafe] rounded-[24px] overflow-hidden group-hover:ring-[3px] group-hover:ring-[#2874f0] group-hover:shadow-lg transition-all flex items-center justify-center relative border border-[#e4e9f2]">
                                            <img src={imgSrc} alt={tile.name} className="w-full h-full object-contain p-2 mix-blend-multiply group-hover:scale-110 transition-transform duration-300" />
                                            <div className="absolute bottom-0 w-full h-1/3 bg-gradient-to-t from-gray-900/10 to-transparent"></div>
                                        </div>
                                        <span className="text-[13px] font-bold text-gray-700 text-center leading-tight line-clamp-2 group-hover:text-[#2874f0] px-1">
                                            {tile.name}
                                        </span>
                                    </Link>
                                )
                            })}
                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}

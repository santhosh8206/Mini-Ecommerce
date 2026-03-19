import React, { Fragment, useEffect, useState, useCallback } from 'react'
import { useParams, Link, useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { getApiUrl } from '../utils/api'
import axios from 'axios'

// ─── Filter Sidebar ──────────────────────────────────────────────────────────
function FilterSidebar({ category, subcategories, brands, searchParams, setSearchParams }) {
    const selectedBrand = searchParams.get('brand') || '';
    const selectedSub = searchParams.get('subcategory') || '';
    const selectedMinPrice = searchParams.get('minPrice') || '';
    const selectedMaxPrice = searchParams.get('maxPrice') || '';
    const selectedRating = searchParams.get('minRating') || '';

    const setParam = (key, value) => {
        const p = new URLSearchParams(searchParams);
        if (value) p.set(key, value); else p.delete(key);
        // Reset page when filter changes
        p.delete('page');
        setSearchParams(p);
    };

    const clearAll = () => setSearchParams({});

    const priceRanges = [
        { label: 'Under ₹500', min: '', max: '500' },
        { label: '₹500 – ₹2,000', min: '500', max: '2000' },
        { label: '₹2,000 – ₹10,000', min: '2000', max: '10000' },
        { label: '₹10,000 – ₹50,000', min: '10000', max: '50000' },
        { label: 'Above ₹50,000', min: '50000', max: '' },
    ];

    const isActivePriceRange = (r) => selectedMinPrice === r.min && selectedMaxPrice === r.max;

    return (
        <aside className="w-64 flex-shrink-0 bg-white border border-gray-100 rounded shadow-sm self-start sticky top-24">
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
                <span className="font-bold text-gray-800 text-sm">Filters</span>
                <button onClick={clearAll} className="text-[#2874f0] text-xs font-bold hover:underline">
                    CLEAR ALL
                </button>
            </div>

            {/* Subcategory */}
            {subcategories.length > 0 && (
                <div className="border-b border-gray-100 px-4 py-3">
                    <p className="font-bold text-gray-700 text-xs uppercase tracking-wider mb-2">Category</p>
                    {subcategories.map(sub => (
                        <label key={sub} className="flex items-center gap-2 py-1 cursor-pointer group">
                            <input
                                type="radio"
                                name="subcategory"
                                checked={selectedSub === sub}
                                onChange={() => setParam('subcategory', selectedSub === sub ? '' : sub)}
                                className="accent-[#2874f0]"
                            />
                            <span className={`text-sm group-hover:text-[#2874f0] transition-colors ${selectedSub === sub ? 'text-[#2874f0] font-semibold' : 'text-gray-600'}`}>
                                {sub}
                            </span>
                        </label>
                    ))}
                </div>
            )}

            {/* Brand */}
            {brands.length > 0 && (
                <div className="border-b border-gray-100 px-4 py-3">
                    <p className="font-bold text-gray-700 text-xs uppercase tracking-wider mb-2">Brand</p>
                    {brands.map(b => (
                        <label key={b} className="flex items-center gap-2 py-1 cursor-pointer group">
                            <input
                                type="checkbox"
                                checked={selectedBrand === b}
                                onChange={() => setParam('brand', selectedBrand === b ? '' : b)}
                                className="accent-[#2874f0]"
                            />
                            <span className={`text-sm group-hover:text-[#2874f0] transition-colors ${selectedBrand === b ? 'text-[#2874f0] font-semibold' : 'text-gray-600'}`}>
                                {b}
                            </span>
                        </label>
                    ))}
                </div>
            )}

            {/* Price Range */}
            <div className="border-b border-gray-100 px-4 py-3">
                <p className="font-bold text-gray-700 text-xs uppercase tracking-wider mb-2">Price Range</p>
                {priceRanges.map(r => (
                    <label key={r.label} className="flex items-center gap-2 py-1 cursor-pointer group">
                        <input
                            type="radio"
                            name="priceRange"
                            checked={isActivePriceRange(r)}
                            onChange={() => {
                                const p = new URLSearchParams(searchParams);
                                if (isActivePriceRange(r)) {
                                    p.delete('minPrice'); p.delete('maxPrice');
                                } else {
                                    if (r.min) p.set('minPrice', r.min); else p.delete('minPrice');
                                    if (r.max) p.set('maxPrice', r.max); else p.delete('maxPrice');
                                }
                                p.delete('page');
                                setSearchParams(p);
                            }}
                            className="accent-[#2874f0]"
                        />
                        <span className={`text-sm group-hover:text-[#2874f0] transition-colors ${isActivePriceRange(r) ? 'text-[#2874f0] font-semibold' : 'text-gray-600'}`}>
                            {r.label}
                        </span>
                    </label>
                ))}
            </div>

            {/* Rating */}
            <div className="px-4 py-3">
                <p className="font-bold text-gray-700 text-xs uppercase tracking-wider mb-2">Customer Rating</p>
                {[4, 3, 2].map(star => (
                    <label key={star} className="flex items-center gap-2 py-1 cursor-pointer group">
                        <input
                            type="radio"
                            name="rating"
                            checked={selectedRating === String(star)}
                            onChange={() => setParam('minRating', selectedRating === String(star) ? '' : String(star))}
                            className="accent-[#2874f0]"
                        />
                        <span className={`flex items-center text-sm gap-1 group-hover:text-[#2874f0] ${selectedRating === String(star) ? 'text-[#2874f0] font-semibold' : 'text-gray-600'}`}>
                            {star}★ & above
                        </span>
                    </label>
                ))}
            </div>
        </aside>
    );
}

// ─── Category Page ────────────────────────────────────────────────────────────
export default function CategoryPage() {
    const { category } = useParams();
    const [searchParams, setSearchParams] = useSearchParams();
    const [products, setProducts] = useState([]);
    const [totalCount, setTotalCount] = useState(0);
    const [loading, setLoading] = useState(true);
    const [catMeta, setCatMeta] = useState(null); // from /api/v1/categories/:name

    const sort = searchParams.get('sort') || '';
    const brand = searchParams.get('brand') || '';
    const subcategory = searchParams.get('subcategory') || '';
    const page = parseInt(searchParams.get('page')) || 1;
    const LIMIT = 20;

    const categoryName = category.replace(/-/g, ' ');
    const catSlug = category;

    // Fetch category metadata (subcategories + brands) from backend
    useEffect(() => {
        axios.get(getApiUrl(`/categories/${encodeURIComponent(categoryName)}`))
            .then(res => setCatMeta(res.data.category))
            .catch(() => { });
    }, [categoryName]);

    // Fetch products with all active filters
    useEffect(() => {
        setLoading(true);
        const params = new URLSearchParams(searchParams);
        params.set('category', categoryName);
        params.set('limit', LIMIT);
        const url = getApiUrl(`/products?${params.toString()}`);

        axios.get(url)
            .then(res => {
                setProducts(res.data.products || []);
                setTotalCount(res.data.total || 0);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, [category, searchParams]);

    const handleSortChange = (e) => {
        const p = new URLSearchParams(searchParams);
        if (e.target.value) p.set('sort', e.target.value); else p.delete('sort');
        p.delete('page');
        setSearchParams(p);
    };

    const clearFilter = (key) => {
        const p = new URLSearchParams(searchParams);
        p.delete(key);
        setSearchParams(p);
    };

    const setPage = (pg) => {
        const p = new URLSearchParams(searchParams);
        p.set('page', pg);
        setSearchParams(p);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const totalPages = Math.ceil(totalCount / LIMIT);

    // Extract subcategory names and all brands from catMeta
    const subcategoryNames = catMeta?.subcategories?.map(s => s.name) || [];
    const allBrands = catMeta?.subcategories
        ? [...new Set(catMeta.subcategories.flatMap(s => s.brands.map(b => b.name)))]
        : [];

    // Active filter pills
    const activeFilters = [
        brand && { key: 'brand', label: `Brand: ${brand}` },
        subcategory && { key: 'subcategory', label: subcategory },
        searchParams.get('minRating') && { key: 'minRating', label: `${searchParams.get('minRating')}★ & above` },
        (searchParams.get('minPrice') || searchParams.get('maxPrice')) && {
            key: 'price',
            label: `₹${searchParams.get('minPrice') || '0'} – ₹${searchParams.get('maxPrice') || '∞'}`,
            multi: true
        }
    ].filter(Boolean);

    return (
        <Fragment>
            <div className="min-h-screen bg-[#f1f3f6] pt-[120px] pb-12">
                <div className="max-w-[1300px] mx-auto px-4">

                    {/* Breadcrumb */}
                    <div className="flex items-center gap-2 text-xs text-gray-500 mb-4">
                        <Link to="/" className="hover:text-[#2874f0]">Home</Link>
                        <span>›</span>
                        <Link to={`/category/${catSlug}`} className="hover:text-[#2874f0] capitalize">{categoryName}</Link>
                        {subcategory && <><span>›</span><span className="text-gray-700">{subcategory}</span></>}
                        {brand && <><span>›</span><span className="text-gray-700">{brand}</span></>}
                    </div>

                    <div className="flex gap-4 items-start">
                        {/* LEFT SIDEBAR */}
                        <FilterSidebar
                            category={categoryName}
                            subcategories={subcategoryNames}
                            brands={allBrands}
                            searchParams={searchParams}
                            setSearchParams={setSearchParams}
                        />

                        {/* RIGHT CONTENT AREA */}
                        <div className="flex-1 min-w-0">
                            {/* Sort & Result Header */}
                            <div className="bg-white rounded shadow-sm mb-3 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                <div>
                                    <h1 className="text-lg font-bold text-gray-800 capitalize">
                                        {brand || subcategory || categoryName}
                                    </h1>
                                    <p className="text-xs text-gray-500 mt-0.5">{totalCount.toLocaleString()} results found</p>
                                    {/* Active filter pills */}
                                    {activeFilters.length > 0 && (
                                        <div className="flex flex-wrap gap-2 mt-2">
                                            {activeFilters.map(f => (
                                                <span key={f.key} className="inline-flex items-center bg-blue-50 border border-[#2874f0]/30 text-[#2874f0] text-xs font-semibold px-2.5 py-1 rounded-full">
                                                    {f.label}
                                                    <button
                                                        onClick={() => f.multi ? (clearFilter('minPrice'), clearFilter('maxPrice')) : clearFilter(f.key)}
                                                        className="ml-1.5 hover:opacity-60 font-bold text-sm leading-none"
                                                    >×</button>
                                                </span>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                <div className="flex items-center gap-2 flex-shrink-0">
                                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Sort By:</span>
                                    {[
                                        { label: 'Relevance', value: '' },
                                        { label: 'Price: Low', value: 'price-asc' },
                                        { label: 'Price: High', value: 'price-desc' },
                                        { label: 'Top Rated', value: 'rating-desc' },
                                    ].map(s => (
                                        <button
                                            key={s.value}
                                            onClick={() => handleSortChange({ target: { value: s.value } })}
                                            className={`text-xs px-3 py-1.5 rounded-full border font-semibold transition-all
                                                ${sort === s.value
                                                    ? 'bg-[#2874f0] text-white border-[#2874f0]'
                                                    : 'border-gray-200 text-gray-600 hover:border-[#2874f0] hover:text-[#2874f0]'
                                                }`}
                                        >
                                            {s.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Product Grid */}
                            {loading ? (
                                <div className="flex justify-center items-center h-64">
                                    <div className="animate-spin rounded-full h-12 w-12 border-4 border-[#2874f0] border-t-transparent"></div>
                                </div>
                            ) : products.length > 0 ? (
                                <>
                                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                                        {products.map(product => (
                                            <ProductCard key={product._id} product={product} flipkart />
                                        ))}
                                    </div>

                                    {/* Pagination */}
                                    {totalPages > 1 && (
                                        <div className="flex justify-center items-center gap-2 mt-8">
                                            <button
                                                disabled={page <= 1}
                                                onClick={() => setPage(page - 1)}
                                                className="px-4 py-2 rounded border border-gray-300 text-sm font-semibold disabled:opacity-40 hover:border-[#2874f0] hover:text-[#2874f0] transition-colors"
                                            >
                                                ← Prev
                                            </button>
                                            {Array.from({ length: Math.min(totalPages, 7) }, (_, i) => {
                                                const pg = i + 1;
                                                return (
                                                    <button
                                                        key={pg}
                                                        onClick={() => setPage(pg)}
                                                        className={`w-9 h-9 rounded border text-sm font-bold transition-all
                                                            ${page === pg
                                                                ? 'bg-[#2874f0] text-white border-[#2874f0]'
                                                                : 'border-gray-200 text-gray-600 hover:border-[#2874f0] hover:text-[#2874f0]'
                                                            }`}
                                                    >
                                                        {pg}
                                                    </button>
                                                );
                                            })}
                                            <button
                                                disabled={page >= totalPages}
                                                onClick={() => setPage(page + 1)}
                                                className="px-4 py-2 rounded border border-gray-300 text-sm font-semibold disabled:opacity-40 hover:border-[#2874f0] hover:text-[#2874f0] transition-colors"
                                            >
                                                Next →
                                            </button>
                                        </div>
                                    )}
                                </>
                            ) : (
                                <div className="bg-white rounded shadow-sm text-center py-24">
                                    <p className="text-5xl mb-4">🔍</p>
                                    <p className="text-xl font-bold text-gray-700">No products found</p>
                                    <p className="text-sm text-gray-400 mt-2">Try adjusting or clearing your filters</p>
                                    <button onClick={() => setSearchParams({})} className="mt-4 text-[#2874f0] font-semibold text-sm hover:underline">
                                        Clear All Filters
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </Fragment>
    );
}

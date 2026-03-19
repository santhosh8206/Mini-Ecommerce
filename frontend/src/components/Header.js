import React, { useState, useRef } from 'react'
import Search from './Search'
import { Link, useLocation } from 'react-router-dom'
import useCategories from '../hooks/useCategories'

// ─── SVG Icon Map — Exactly matching Flipkart styles ─────────────────────────
const CategoryIcons = {
    Mobiles: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
            <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
            <path d="M12 18h.01" />
        </svg>
    ),
    Fashion: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
            <path d="M20.38 3.46L16 2a4 4 0 01-8 0L3.62 3.46a2 2 0 00-1.62 1.96V10a8 8 0 005 7.42V22h10v-4.58a8 8 0 005-7.42V5.42a2 2 0 00-1.62-1.96z" />
        </svg>
    ),
    Electronics: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
            <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
            <path d="M8 21h8M12 17v4" />
        </svg>
    ),
    Home: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
            <path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
    ),
    Appliances: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
            <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
            <path d="M5 10h14M12 18h.01" />
        </svg>
    ),
    Beauty: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
        </svg>
    ),
    'Toys, Baby & More': (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
            <circle cx="12" cy="7" r="4" />
            <path d="M5.5 21l1.8-8.3a4 4 0 017.4 0l1.8 8.3" />
        </svg>
    ),
    'Food & Grocery': (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
            <path d="M4 11a1 1 0 011-1h14a1 1 0 011 1v2a4 4 0 01-4 4H8a4 4 0 01-4-4v-2z" />
            <path d="M9 10V6a3 3 0 016 0v4" />
        </svg>
    ),
    'Auto Accessories': (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
            <rect x="2" y="10" width="20" height="8" rx="2" ry="2" />
            <circle cx="7" cy="18" r="2" />
            <circle cx="17" cy="18" r="2" />
            <path d="M4 10l2-4h12l2 4" />
        </svg>
    ),
    '2 Wheelers': (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
            <circle cx="6" cy="17" r="3" />
            <circle cx="18" cy="17" r="3" />
            <path d="M12 17l-1-4h3l-2-7h-3l-1 4h-2" />
        </svg>
    ),
    'Sports & More': (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
            <circle cx="12" cy="12" r="10" />
            <path d="M8 8l8 8M16 8l-8 8" />
        </svg>
    ),
    'Books & More': (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
            <path d="M4 19.5A2.5 2.5 0 016.5 17H20M4 4.5A2.5 2.5 0 016.5 2H20v20H6.5a2.5 2.5 0 01-2.5-2.5v-15z" />
        </svg>
    ),
    Furniture: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
            <path d="M4 18v3m16-3v3M4 11h16M4 15h16M19 11l-3-7H8l-3 7" />
        </svg>
    ),
};

const getIcon = (catName) => CategoryIcons[catName] || (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 16v-4m0-4h.01" />
    </svg>
);

// ─── Category Tab Component ──────────────────────────────────────────────────
function CategoryTab({ cat, isRightAligned = false }) {
    const [open, setOpen] = useState(false);
    const leaveTimer = useRef(null);
    const catSlug = cat.name.toLowerCase().replace(/[^\w-]+/g, '-');

    const handleMouseEnter = () => { clearTimeout(leaveTimer.current); setOpen(true); };
    const handleMouseLeave = () => { leaveTimer.current = setTimeout(() => setOpen(false), 200); };

    return (
        <div className="relative h-full flex-shrink-0" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
            
            <Link to={`/store/${catSlug}`} className={`h-full px-4 flex flex-col items-center justify-center gap-[2px] transition-colors relative
                ${open ? 'text-[#2874f0]' : 'text-gray-700 hover:text-[#2874f0]'}`}
            >
                {getIcon(cat.name)}
                <span className="text-[11px] font-bold leading-none whitespace-nowrap mt-1">
                    {cat.name}
                </span>
                <span className={`absolute bottom-0 left-0 right-0 h-[3px] rounded-t transition-all duration-150 ${open ? 'bg-[#2874f0]' : 'bg-transparent'}`} />
            </Link>

            {/* Mega Dropdown Panel */}
            {open && (
                <div
                    className={`absolute top-full ${isRightAligned ? 'right-0' : 'left-0'} z-50 bg-white shadow-2xl border border-gray-100 min-w-[650px] overflow-hidden`}
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                >
                    <div className="grid grid-cols-3 gap-6 p-6">
                        {(cat.subcategories || []).map(sub => (
                            <div key={sub.name}>
                                <Link
                                    to={`/category/${catSlug}?subcategory=${encodeURIComponent(sub.name)}`}
                                    className="block text-[12px] font-bold text-gray-900 border-b border-gray-100 mb-2.5 pb-1 hover:text-[#2874f0] uppercase tracking-wide"
                                >
                                    {sub.name}
                                </Link>
                                <ul className="space-y-1.5">
                                    {(sub.brands || []).map(b => (
                                        <li key={b.name}>
                                            <Link
                                                to={`/category/${catSlug}?brand=${encodeURIComponent(b.name)}`}
                                                className="text-[13px] text-gray-550 hover:text-[#2874f0] transition-colors block leading-tight font-medium"
                                            >
                                                {b.name}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                    <div className="bg-gray-50 px-5 py-2 border-t border-gray-100 flex justify-end">
                        <Link to={`/category/${catSlug}`} className="text-xs font-bold text-[#2874f0] hover:underline uppercase tracking-widest">
                            View All {cat.name} products
                        </Link>
                    </div>
                </div>
            )}
        </div>
    );
}

// ─── Main Header ─────────────────────────────────────────────────────────────
export default function Header({ cartItems }) {
    const { categories, loading } = useCategories();
    const location = useLocation();

    return (
        <header className="z-[100] relative">
            {/* Top Bar (Blue) */}
            <div className="bg-[#2874f0] fixed top-0 w-full z-[110] shadow-sm">
                <div className="max-w-[1300px] mx-auto px-4 h-[56px] flex items-center gap-4">
                    
                    {/* Logo Section */}
                    <Link to="/" className="flex flex-col items-start leading-none -mt-1 flex-shrink-0 group">
                        <span className="text-white font-extrabold italic text-2xl tracking-tight">
                            Flipkart<span className="italic font-bold text-[#ffe500] text-sm ml-0.5">Plus</span>
                        </span>
                        <div className="flex items-center gap-0.5 mt-[-2px]">
                            <span className="text-[11px] font-bold text-gray-100 opacity-90">Explore</span>
                            <span className="text-[11px] font-bold text-[#ffe500]">Plus ✦</span>
                        </div>
                    </Link>

                    {/* Search Component */}
                    <div className="flex-grow max-w-2xl px-2">
                        <Search />
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-5 ml-2 flex-shrink-0">
                        {/* Login Dropdown */}
                        <div className="group relative">
                            {/* Trigger */}
                            <Link to="/login" className="flex items-center gap-2 bg-white text-[#2874f0] px-6 py-1.5 rounded-sm hover:bg-blue-50 font-medium text-sm transition-colors shadow-sm">
                                Login
                                <svg className="w-3.5 h-3.5 mt-0.5 group-hover:rotate-180 transition-transform duration-300" fill="currentColor" viewBox="0 0 20 20"><path d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" /></svg>
                            </Link>

                            {/* Dropdown Panel */}
                            <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-300 z-[120]">
                                <div className="bg-white rounded-xl shadow-xl shadow-black/10 border border-gray-100 w-[260px] overflow-hidden">
                                    {/* Sign up header */}
                                    <div className="flex justify-between items-center px-5 py-4 border-b border-gray-100">
                                        <span className="text-[14px] font-medium text-gray-700">New customer?</span>
                                        <Link to="/signup" className="text-[#2874f0] font-bold text-[14px] hover:underline">Sign Up</Link>
                                    </div>

                                    {/* List items */}
                                    <ul className="py-2 text-[14px] font-medium text-gray-700">
                                        <li><Link to="/page/profile" className="flex items-center gap-4 px-5 py-3 hover:bg-gray-50 transition-colors">
                                            <svg className="w-[18px] h-[18px] text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                                            My Profile
                                        </Link></li>
                                        <li><Link to="/page/plus" className="flex items-center gap-4 px-5 py-3 hover:bg-gray-50 transition-colors">
                                            <svg className="w-[18px] h-[18px] text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>
                                            Flipkart Plus Zone
                                        </Link></li>
                                        <li><Link to="/page/orders" className="flex items-center gap-4 px-5 py-3 hover:bg-gray-50 transition-colors">
                                            <svg className="w-[18px] h-[18px] text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>
                                            Orders
                                        </Link></li>
                                        <li><Link to="/page/wishlist" className="flex items-center gap-4 px-5 py-3 hover:bg-gray-50 transition-colors">
                                            <svg className="w-[18px] h-[18px] text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                                            Wishlist
                                        </Link></li>
                                        <li><Link to="/page/seller" className="flex items-center gap-4 px-5 py-3 hover:bg-gray-50 transition-colors">
                                            <svg className="w-[18px] h-[18px] text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
                                            Become a Seller
                                        </Link></li>
                                        
                                        <li><Link to="/page/rewards" className="flex items-center gap-4 px-5 py-3 hover:bg-gray-50 transition-colors">
                                            <svg className="w-[18px] h-[18px] text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" /></svg>
                                            Rewards
                                        </Link></li>
                                        <li><Link to="/page/giftcards" className="flex items-center gap-4 px-5 py-3 hover:bg-gray-50 transition-colors">
                                            <svg className="w-[18px] h-[18px] text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
                                            Gift Cards
                                        </Link></li>
                                        <li><Link to="/page/notifications" className="flex items-center gap-4 px-5 py-3 hover:bg-gray-50 transition-colors">
                                            <svg className="w-[18px] h-[18px] text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
                                            Notification Preferences
                                        </Link></li>
                                        <li><Link to="/page/support" className="flex items-center gap-4 px-5 py-3 hover:bg-gray-50 transition-colors">
                                            <svg className="w-[18px] h-[18px] text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M18 9v3m0 0v5a2 2 0 01-2 2H8a2 2 0 01-2-2v-5m12 0a2 2 0 012 2v2a2 2 0 01-2 2h-1M6 12a2 2 0 00-2 2v2a2 2 0 002 2h1m-1-9a9 9 0 1118 0v2a9 9 0 01-18 0v-2z" /></svg>
                                            24x7 Customer Care
                                        </Link></li>
                                        <li><Link to="/page/advertise" className="flex items-center gap-4 px-5 py-3 hover:bg-gray-50 transition-colors">
                                            <svg className="w-[18px] h-[18px] text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" /></svg>
                                            Advertise
                                        </Link></li>
                                        <li><Link to="/page/app" className="flex items-center gap-4 px-5 py-3 hover:bg-gray-50 transition-colors">
                                            <svg className="w-[18px] h-[18px] text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                                            Download App
                                        </Link></li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        
                        <div className="group relative flex items-center gap-1 text-white font-bold text-[15px] cursor-pointer">
                            More
                            <svg className="w-3.5 h-3.5 group-hover:rotate-180 transition-transform" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" />
                            </svg>
                        </div>

                        <Link to="/cart" className="flex items-center gap-1.5 text-white font-bold text-[15px] hover:text-white group transition-colors relative">
                            <div className="relative">
                                <svg className="w-5.5 h-5.5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96C5 16.1 6.1 17 7.2 17H19v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63H15.5c.75 0 1.41-.41 1.75-1.03l3.58-6.49A1 1 0 0020 4H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z" />
                                </svg>
                                {cartItems.length > 0 && (
                                    <span className="absolute -top-1.5 -right-1.5 bg-[#ff6161] text-white text-[9px] font-black w-4 h-4 flex items-center justify-center rounded-full leading-none border border-white">
                                        {cartItems.length}
                                    </span>
                                )}
                            </div>
                            Cart
                        </Link>
                    </div>
                </div>
            </div>

            {/* Category Nav Bar (White) */}
            <div className="bg-white fixed top-[56px] w-full z-[100] border-b border-gray-200 shadow-sm h-[64px]">
                <div className="max-w-[1300px] mx-auto flex items-center h-full px-2 overflow-x-auto lg:overflow-visible no-scrollbar">
                    
                    {/* For You tab */}
                    <Link
                        to="/"
                        className={`flex-shrink-0 px-5 flex flex-col items-center justify-center gap-[2px] transition-colors relative h-full
                            ${location.pathname === '/' ? 'text-[#2874f0]' : 'text-gray-700 hover:text-[#2874f0]'}`}
                    >
                        <svg viewBox="0 0 24 24" fill={location.pathname === '/' ? "#2874f0" : "none"} stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
                            <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                            <path d="M3 9h18M9 21V9" />
                        </svg>
                        <span className="text-[11px] font-bold mt-1">For You</span>
                        {location.pathname === '/' && (
                            <span className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#2874f0] rounded-t" />
                        )}
                    </Link>

                    {/* Dynamic Tabs from API */}
                    {loading ? (
                        <div className="flex gap-4 px-4 overflow-hidden">
                            {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
                                <div key={i} className="flex flex-col items-center gap-1 py-3 px-3 animate-pulse">
                                    <div className="w-6 h-6 bg-gray-100 rounded-md" />
                                    <div className="w-12 h-2 bg-gray-100 rounded-sm" />
                                </div>
                            ))}
                        </div>
                    ) : (
                        categories.map((cat, idx) => <CategoryTab key={cat.id} cat={cat} isRightAligned={idx >= categories.length - 3} />)
                    )}
                </div>
            </div>
        </header>
    );
}

import React from 'react';
import { Link } from 'react-router-dom';

export default function ProductCard({ product, flipkart = false }) {
    
    // Flipkart Style Card
    if (flipkart) {
        return (
            <Link to={`/product/${product._id}`} className="group relative bg-white block rounded-sm hover:shadow-[0_2px_10px_0_rgba(0,0,0,0.1)] transition-shadow duration-300 p-4 border border-transparent hover:border-gray-50 flex flex-col h-[340px]">
                {/* Image Section */}
                <div className="relative h-44 w-full flex items-center justify-center mb-4">
                    <img
                        src={product.image || 'https://placehold.co/160x160?text=img'}
                        alt={product.name}
                        className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                    />
                    {/* Like Button (Heart) */}
                    <button className="absolute top-0 right-0 p-1.5 text-gray-300 hover:text-red-500 transition-colors z-10" onClick={(e) => e.preventDefault()}>
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                        </svg>
                    </button>
                </div>

                {/* Content Section */}
                <div className="flex flex-col flex-grow">
                    {/* Brand */}
                    <p className="text-[12px] font-bold text-gray-400 uppercase tracking-wide mb-1 opacity-80">{product.brand}</p>
                    
                    {/* Title */}
                    <div className="flex items-start justify-between gap-2 mb-1">
                        <h3 className="text-sm font-medium text-gray-800 line-clamp-1 group-hover:text-[#2874f0] transition-colors flex-grow leading-tight">
                            {product.name}
                        </h3>
                        {/* FLIPKART ASSURED BADGE */}
                        <div className="flex-shrink-0 pt-0.5">
                            <span className="text-[9px] font-black italic text-[#2874f0] tracking-tighter">
                                f-assured
                            </span>
                        </div>
                    </div>

                    <div className="flex items-center gap-1.5 mb-2">
                        <div className="bg-[#388e3c] text-white text-[11px] font-bold px-1.5 py-0.5 rounded-[3px] flex items-center gap-0.5">
                            {product.rating} <span className="text-[10px]">★</span>
                        </div>
                        <span className="text-[12px] font-semibold text-gray-500">
                            ({(product.numOfReviews || Math.floor(product.rating * 1234)).toLocaleString()})
                        </span>
                    </div>

                    <div className="mt-auto">
                        <div className="flex items-end gap-2 mb-1">
                            <span className="text-base font-bold text-gray-900">
                                ₹{product.price.toLocaleString()}
                            </span>
                            {product.discount > 0 && (
                                <>
                                    <span className="text-sm text-gray-500 line-through font-medium">
                                        ₹{Math.floor(product.price / (1 - product.discount/100)).toLocaleString()}
                                    </span>
                                    <span className="text-xs font-bold text-[#388e3c]">
                                        {product.discount}% off
                                    </span>
                                </>
                            )}
                        </div>
                        <p className="text-[12px] font-bold text-gray-700">Free delivery</p>
                    </div>
                </div>
            </Link>
        );
    }

    // Default Amazon Style Card (Fallback)
    return (
        <div className="w-full sm:w-1/2 md:w-1/3 lg:w-1/4 p-4">
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-2xl transition-all duration-300 border border-gray-100 h-full flex flex-col group relative">
                {product.discount > 0 && (
                    <div className="absolute top-3 left-3 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded-sm z-10 shadow-sm">
                        -{product.discount}% OFF
                    </div>
                )}
                
                <div className="relative overflow-hidden h-56 flex items-center justify-center p-6 bg-gray-50/50">
                    <img
                        alt={product.name}
                        className="max-h-full max-w-full object-contain transform group-hover:scale-110 transition-transform duration-700"
                        src={product.image || "https://placehold.co/600x400?text=No+Image"}
                        onError={(e) => { e.target.src = 'https://placehold.co/600x400?text=No+Image'; }}
                    />
                </div>
                
                <div className="p-4 flex flex-col flex-grow">
                    <div className="flex justify-between items-start mb-1">
                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter bg-gray-100 px-1.5 py-0.5 rounded">{product.brand}</span>
                    </div>
                    
                    <h5 className="text-sm font-semibold text-amazon-blue line-clamp-2 h-10 mb-2 leading-snug">
                        <Link to={"/product/" + product._id} className="hover:text-amazon-yellow transition-colors">{product.name}</Link>
                    </h5>

                    <div className="flex items-center mb-3">
                        <div className="flex text-amazon-yellow text-xs mr-2">
                            <div className="relative">
                                <div className="text-gray-200">★★★★★</div>
                                <div className="absolute top-0 left-0 overflow-hidden text-amazon-yellow" style={{ width: `${(product.rating || 0) / 5 * 100}%` }}>
                                    ★★★★★
                                </div>
                            </div>
                        </div>
                        <span className="text-[10px] font-bold text-gray-400">{(product.rating || 0).toFixed(1)}</span>
                    </div>

                    <div className="mt-auto">
                        <div className="flex items-baseline space-x-2 mb-3">
                            <p className="text-xl font-black text-amazon-blue">&#x20B9;{product.price.toLocaleString()}</p>
                            {product.discount > 0 && (
                                <p className="text-xs text-gray-400 line-through">
                                    &#x20B9;{Math.floor(product.price / (1 - product.discount/100)).toLocaleString()}
                                </p>
                            )}
                        </div>

                        <Link
                            to={"/product/" + product._id}
                            className="w-full block text-center bg-amazon-yellow hover:bg-[#f7ca00] text-amazon-blue font-bold py-2 px-4 rounded shadow-sm hover:shadow transition-all text-xs"
                        >
                            View Details
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

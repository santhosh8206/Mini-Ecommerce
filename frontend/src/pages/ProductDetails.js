import { useEffect, useState } from "react"
import { useParams, Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { getApiUrl } from "../utils/api";
import axios from 'axios';

export default function ProductDetails({ cartItems, setCartItems }) {
    const [product, setProduct] = useState(null);
    const [qty, setQty] = useState(1);
    const [pincode, setPincode] = useState('');
    const [deliveryPincode, setDeliveryPincode] = useState('');
    const { id } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        if (!id) return;
        axios.get(getApiUrl('/product/') + id)
            .then(res => setProduct(res.data))
            .catch(err => console.error('Product Details error:', err.message));
    }, [id]);

    function addToCart() {
        const itemExist = cartItems.find((item) => item.product._id === product._id);
        if (!itemExist) {
            setCartItems(state => [...state, { product, qty }]);
            toast.success("Added to your Cart");
        } else {
            toast.info("Item is already in your Cart");
        }
    }

    function handlePinCheck() {
        if(pincode.length === 6) {
            setDeliveryPincode(pincode);
        } else {
            toast.error("Please enter a valid 6-digit Pincode");
        }
    }

    function buyNow() {
        navigate('/checkout', { state: { buyNowItem: { product, qty } } });
    }

    if (!product) return (
        <div className="min-h-screen pt-[120px] bg-white flex justify-center py-20">
            <div className="w-10 h-10 border-4 border-[#2874f0] border-t-transparent rounded-full animate-spin"></div>
        </div>
    );

    const mrp = Math.floor(product.price / (1 - (product.discount || 0)/100));

    return (
        <div className="min-h-screen bg-[#f1f3f6] pt-[120px] pb-12">
            <div className="max-w-[1300px] mx-auto px-4">
                
                {/* Main Card (Flipkart layout: left img, right content) */}
                <div className="bg-white rounded-sm shadow-sm flex flex-col md:flex-row relative">
                    
                    {/* LEFT COLUMN: Sticky Image + Buttons */}
                    <div className="w-full md:w-[40%] p-6 border-r border-gray-100 flex-shrink-0 relative">
                        <div className="sticky top-[140px]">
                            
                            {/* Thumbnails + Main Image Layout */}
                            <div className="flex gap-4 mb-4 h-[400px]">
                                {/* Left Thumbnails */}
                                <div className="w-16 flex flex-col gap-2">
                                    <div className="w-16 h-16 border border-[#2874f0] p-1 rounded-sm cursor-pointer opacity-100">
                                        <img src={product.image} className="w-full h-full object-contain" />
                                    </div>
                                    <div className="w-16 h-16 border border-gray-200 p-1 rounded-sm cursor-pointer hover:border-[#2874f0] opacity-50">
                                        <img src={product.image} className="w-full h-full object-contain grayscale" />
                                    </div>
                                    <div className="w-16 h-16 border border-gray-200 p-1 rounded-sm cursor-pointer hover:border-[#2874f0] opacity-50">
                                        <img src={product.image} className="w-full h-full object-contain grayscale" />
                                    </div>
                                </div>
                                
                                {/* Main Center Image */}
                                <div className="flex-1 border border-gray-100 p-4 flex justify-center items-center relative group">
                                    <img 
                                        src={product.image} 
                                        alt={product.name}
                                        className="max-h-full max-w-full object-contain hover:scale-110 transition-transform duration-300" 
                                    />
                                    {/* Like Heart */}
                                    <div className="absolute top-4 right-4 text-gray-300 hover:text-red-500 bg-white rounded-full p-2 shadow-sm cursor-pointer border border-gray-100">
                                        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
                                    </div>
                                </div>
                            </div>

                            {/* Action Buttons (Yellow + Orange) */}
                            <div className="flex gap-2">
                                <button 
                                    onClick={addToCart}
                                    disabled={product.stock === 0}
                                    className="flex-1 bg-[#ff9f00] hover:bg-[#ff9f00]/90 text-white font-black uppercase text-sm py-4 px-2 rounded-sm shadow-sm flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
                                    Add to Cart
                                </button>
                                <button 
                                    onClick={buyNow}
                                    disabled={product.stock === 0}
                                    className="flex-1 bg-[#fb641b] hover:bg-[#fb641b]/90 text-white font-black uppercase text-sm py-4 px-2 rounded-sm shadow-sm flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                                    Buy Now
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT COLUMN: Details */}
                    <div className="w-full md:w-[60%] p-6">
                        
                        {/* Breadcrumb */}
                        <div className="flex text-xs text-gray-500 mb-2 gap-1 font-bold">
                            <Link to="/" className="hover:text-[#2874f0]">Home</Link>
                            <span className="opacity-50">&gt;</span>
                            <Link to={`/category/${product.category}`} className="hover:text-[#2874f0]">{product.category}</Link>
                            <span className="opacity-50">&gt;</span>
                            <span className="text-gray-400 truncate">{product.name}</span>
                        </div>

                        {/* Title Section */}
                        <h1 className="text-[18px] font-medium text-gray-900 leading-snug mb-2 pr-16 relative">
                            {product.name}
                        </h1>

                        {/* Ratings Badge List */}
                        <div className="flex items-center gap-2 mb-4">
                            <div className="bg-[#388e3c] text-white text-[12px] font-bold px-1.5 py-0.5 rounded-[3px] flex items-center gap-1 shadow-sm">
                                {product.rating} <span className="text-[10px]">★</span>
                            </div>
                            <span className="text-[13px] font-bold text-gray-500 hover:text-[#2874f0] cursor-pointer">
                                {(product.numOfReviews || 1245).toLocaleString()} Ratings & {Math.floor((product.numOfReviews || 1245) * 0.1)} Reviews
                            </span>
                            {/* Assured Badge */}
                            <span className="ml-2 font-black italic text-[#2874f0] text-xs tracking-tighter">f-assured</span>
                        </div>

                        <div className="flex items-center gap-2 mb-4">
                            <span className="text-[#388e3c] font-black text-[13px]">Extra ₹{mrp - product.price} off</span>
                        </div>

                        {/* Price Area */}
                        <div className="flex items-end gap-3 mb-2">
                            <span className="text-[28px] font-bold text-gray-900 leading-none">₹{product.price.toLocaleString()}</span>
                            {product.discount > 0 && (
                                <>
                                    <span className="text-[16px] text-gray-500 line-through leading-none mb-1">₹{mrp.toLocaleString()}</span>
                                    <span className="text-[16px] font-semibold text-[#388e3c] leading-none mb-1">{product.discount}% off</span>
                                </>
                            )}
                        </div>
                        
                        {/* Delivery & Pincode Check */}
                        <div className="flex items-start gap-4 mb-6">
                            <div className="text-gray-500 font-semibold w-[100px] text-sm mt-1">Delivery</div>
                            <div className="flex-1">
                                {deliveryPincode ? (
                                    <>
                                        <div className="flex items-center gap-2">
                                            <svg className="w-4 h-4 text-gray-500" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
                                            <span className="text-gray-900 font-bold text-sm">{deliveryPincode}</span>
                                            <span className="font-bold text-[#2874f0] text-sm cursor-pointer ml-4 hover:underline" onClick={() => { setDeliveryPincode(''); setPincode(''); }}>Change</span>
                                        </div>
                                        {product.stock > 0 ? (
                                            <div className="flex items-center gap-2 mt-3">
                                                <span className="text-[14px] font-bold text-gray-900 border-r border-gray-300 pr-3">Delivery by Tomorrow</span>
                                                <span className="text-[14px] font-medium text-gray-500 line-through">₹40</span>
                                                <span className="text-[14px] text-[#388e3c] font-bold ml-1">Free</span>
                                            </div>
                                        ) : (
                                            <div className="text-[14px] font-black text-red-600 mt-2">Currently Out of Stock for this pincode</div>
                                        )}
                                    </>
                                ) : (
                                    <div className="flex border-b-2 border-[#2874f0] w-max pb-1 relative">
                                        <svg className="w-4 h-4 text-[#2874f0] absolute left-0 bottom-[6px]" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
                                        <input
                                            type="text"
                                            maxLength="6"
                                            value={pincode}
                                            onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                                            placeholder="Enter Delivery Pincode"
                                            className="outline-none border-none text-sm font-medium w-[200px] pl-6 text-[#2874f0] placeholder-gray-400 pr-12 focus:ring-0 bg-transparent"
                                        />
                                        <button 
                                            onClick={handlePinCheck}
                                            className="text-sm font-bold text-[#2874f0] cursor-pointer hover:underline right-0 absolute bottom-[5px] focus:outline-none"
                                        >
                                            Check
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Available Offers section */}
                        <div className="mt-6">
                            <h4 className="text-[15px] font-semibold text-gray-900 mb-3">Available offers</h4>
                            <ul className="space-y-3">
                                {[
                                    { t: 'Bank Offer', d: '10% off on SBI Credit Card EMI Transactions, up to ₹1,500 on orders of ₹5,000 and above', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/SBI-logo.svg/32px-SBI-logo.svg.png' },
                                    { t: 'Bank Offer', d: '10% off on HDFC Bank Credit Card EMI Transactions, up to ₹1,500 on orders of ₹5,000 and above', logo: 'https://1000logos.net/wp-content/uploads/2021/06/HDFC-Bank-emblem.png' },
                                    { t: 'Special Price', d: 'Get extra 15% off (price inclusive of cashback/coupon)', logo: 'https://rukminim2.flixcart.com/www/36/36/promos/06/09/2016/c22c9fc4-0555-4460-a401-bf5c28d7ba29.png?q=90' },
                                ].map((off, i) => (
                                    <li key={i} className="flex gap-2 text-sm items-start">
                                        <img src={off.logo} className="w-5 h-5 object-contain flex-shrink-0 mt-[2px]" alt="tag" />
                                        <span className="text-gray-900">
                                            <span className="font-bold mr-1">{off.t}</span>
                                            {off.d} <span className="text-[#2874f0] font-bold cursor-pointer">T&C</span>
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Service / Warranty Info */}
                        <div className="flex items-start gap-8 mt-8 border-t border-b border-gray-100 py-6">
                            <div className="flex gap-4 w-[180px]">
                                <span className="text-sm font-semibold text-gray-500">Warranty</span>
                            </div>
                            <div className="text-sm text-gray-900">
                                <p>1 Year Brand Warranty</p>
                                <Link to="/page/warranty-information" className="text-[#2874f0] font-bold text-[13px] mt-1 cursor-pointer hover:underline block">Know More</Link>
                            </div>
                        </div>

                        {/* Specifications Table */}
                        <div className="mt-8 border border-gray-100 rounded-sm">
                            <div className="p-4 border-b border-gray-100">
                                <h3 className="text-lg font-medium text-gray-900">Specifications</h3>
                            </div>
                            <div className="p-4">
                                <div className="text-sm text-gray-900 flex mb-4">
                                    <div className="w-[180px] text-gray-500">Brand</div>
                                    <div>{product.brand}</div>
                                </div>
                                <div className="text-sm text-gray-900 flex mb-4">
                                    <div className="w-[180px] text-gray-500">Subcategory</div>
                                    <div>{product.subcategory}</div>
                                </div>
                                <div className="text-sm text-gray-900 flex mb-4">
                                    <div className="w-[180px] text-gray-500">Seller</div>
                                    <div className="text-[#2874f0] font-bold">{product.seller} • <span className="bg-[#2874f0] text-white text-[10px] px-1.5 py-0.5 rounded-sm ml-1">4.5 ★</span></div>
                                </div>
                                <div className="text-sm text-gray-900 flex mb-4">
                                    <div className="w-[180px] text-gray-500">Description</div>
                                    <div className="flex-1 leading-relaxed">{product.description}</div>
                                </div>
                            </div>
                        </div>

                    </div>{/* end right column */}
                </div>
            </div>
        </div>
    )
}

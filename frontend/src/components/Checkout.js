import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';
import { getApiUrl } from '../utils/api';
import axios from 'axios';

export default function Checkout({ cartItems, setCartItems }) {
    const navigate = useNavigate();
    const location = useLocation();
    
    const buyNowItem = location.state?.buyNowItem;
    const checkoutItems = buyNowItem ? [buyNowItem] : cartItems;

    const [customerDetails, setCustomerDetails] = useState({
        name: '',
        address: '',
        phone: ''
    });
    const [paymentMethod, setPaymentMethod] = useState('UPI'); // Default to UPI
    const [loading, setLoading] = useState(false);

    const totalAmount = checkoutItems.reduce((acc, item) => acc + item.product.price * item.qty, 0);

    const handleInputChange = (e) => {
        setCustomerDetails({ ...customerDetails, [e.target.name]: e.target.value });
    };

    const placeOrder = async (method) => {
        if (!customerDetails.name || !customerDetails.address || !customerDetails.phone) {
            toast.error("Please fill in all details");
            return;
        }

        setLoading(true);
        try {
            const orderData = {
                customerName: customerDetails.name,
                shippingAddress: customerDetails.address,
                products: checkoutItems.map(item => ({
                    productId: item.product._id,
                    quantity: item.qty
                })),
                totalAmount: totalAmount,
                paymentMethod: method,
                paymentStatus: method === 'COD' ? 'Pending' : 'Paid'
            };

            const res = await axios.post(getApiUrl('/order'), orderData);

            if (res.status === 200 || res.status === 201) {
                toast.success(`Order placed successfully via ${method}!`);
                if (!buyNowItem) {
                    setCartItems([]);
                }
                navigate('/');
            }
        } catch (error) {
            console.error(error);
            toast.error("Failed to place order");
        } finally {
            setLoading(false);
        }
    };

    const handleCheckout = () => {
        if (paymentMethod === 'UPI') {
            // Simplified UPI flow (direct to success for demo)
            placeOrder('UPI');
        } else {
            // COD flow
            placeOrder('COD');
        }
    };
    return (
        <div className="min-h-screen bg-[#f1f3f6] pt-[120px] pb-12">
            <div className="max-w-[1100px] mx-auto px-4 flex flex-col md:flex-row gap-5">
                
                {/* Left Side: Accordion Steps */}
                <div className="flex-1 space-y-4">
                    
                    {/* Step 1: Delivery Address */}
                    <div className="bg-white rounded-[2px] shadow-sm">
                        <div className="bg-[#2874f0] p-4 text-white flex items-center font-medium rounded-t-[2px]">
                            <span className="bg-white text-[#2874f0] text-sm font-bold px-2 py-0.5 rounded-sm mr-4">1</span>
                            DELIVERY ADDRESS
                        </div>
                        
                        <div className="p-6 sm:px-8">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                                <div className="space-y-1 block relative">
                                    <input
                                        type="text"
                                        name="name"
                                        value={customerDetails.name}
                                        onChange={handleInputChange}
                                        className="w-full px-4 pt-5 pb-2 text-sm border focus:border-[#2874f0] focus:ring-0 outline-none rounded-[3px] transition-colors peer bg-transparent"
                                        placeholder=" "
                                        required
                                    />
                                    <label className={`absolute left-4 top-4 text-gray-400 text-sm transition-all peer-focus:text-[11px] peer-focus:top-[4px] peer-focus:text-[#2874f0] ${customerDetails.name ? 'text-[11px] top-[4px]' : ''} pointer-events-none`}>Name</label>
                                </div>
                                <div className="space-y-1 block relative">
                                    <input
                                        type="text"
                                        name="phone"
                                        value={customerDetails.phone}
                                        onChange={handleInputChange}
                                        className="w-full px-4 pt-5 pb-2 text-sm border focus:border-[#2874f0] focus:ring-0 outline-none rounded-[3px] transition-colors peer bg-transparent"
                                        placeholder=" "
                                        required
                                    />
                                    <label className={`absolute left-4 top-4 text-gray-400 text-sm transition-all peer-focus:text-[11px] peer-focus:top-[4px] peer-focus:text-[#2874f0] ${customerDetails.phone ? 'text-[11px] top-[4px]' : ''} pointer-events-none`}>10-digit mobile number</label>
                                </div>
                            </div>
                            
                            <div className="space-y-1 block relative mb-6">
                                <textarea
                                    name="address"
                                    value={customerDetails.address}
                                    onChange={handleInputChange}
                                    rows="3"
                                    className="w-full px-4 pt-5 pb-2 text-sm border focus:border-[#2874f0] focus:ring-0 outline-none rounded-[3px] transition-colors peer bg-transparent resize-none"
                                    placeholder=" "
                                    required
                                ></textarea>
                                <label className={`absolute left-4 top-4 text-gray-400 text-sm transition-all peer-focus:text-[11px] peer-focus:top-[4px] peer-focus:text-[#2874f0] ${customerDetails.address ? 'text-[11px] top-[4px]' : ''} pointer-events-none`}>Address (Area and Street)</label>
                            </div>
                        </div>
                    </div>

                    {/* Step 2: Order Summary Preview */}
                    <div className="bg-white rounded-[2px] shadow-sm flex items-center p-4 pl-6 text-gray-500 font-medium">
                        <span className="bg-gray-100 text-[#2874f0] text-sm font-bold px-2 py-0.5 rounded-sm mr-4">2</span>
                        ORDER SUMMARY
                    </div>

                    {/* Step 3: Payment Options */}
                    <div className="bg-white rounded-[2px] shadow-sm">
                        <div className="bg-[#2874f0] p-4 text-white flex items-center font-medium rounded-t-[2px]">
                            <span className="bg-white text-[#2874f0] text-sm font-bold px-2 py-0.5 rounded-sm mr-4">3</span>
                            PAYMENT OPTIONS
                        </div>
                        
                        <div className="p-0">
                            {/* UPI Option */}
                            <label className="border-b border-gray-100 flex items-start gap-4 p-4 pl-8 cursor-pointer hover:bg-gray-50 transition-colors">
                                <input 
                                    type="radio" 
                                    name="payment" 
                                    value="UPI" 
                                    checked={paymentMethod === 'UPI'} 
                                    onChange={() => setPaymentMethod('UPI')}
                                    className="mt-1 w-4 h-4 text-[#2874f0] border-gray-300 focus:ring-[#2874f0]" 
                                />
                                <div className="flex-1">
                                    <span className="text-gray-900 font-medium text-sm">UPI (Google Pay, PhonePe, Paytm)</span>
                                    {paymentMethod === 'UPI' && (
                                        <div className="mt-4 pb-2">
                                            <button 
                                                onClick={handleCheckout} 
                                                disabled={loading}
                                                className={`bg-[#fb641b] text-white font-medium uppercase text-[15px] px-10 py-3 rounded-sm shadow-sm hover:shadow-md transition-all ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
                                            >
                                                {loading ? 'Processing...' : 'Pay ₹' + totalAmount.toLocaleString()}
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </label>

                            {/* COD Option */}
                            <label className="flex items-start gap-4 p-4 pl-8 cursor-pointer hover:bg-gray-50 transition-colors">
                                <input 
                                    type="radio" 
                                    name="payment" 
                                    value="COD" 
                                    checked={paymentMethod === 'COD'} 
                                    onChange={() => setPaymentMethod('COD')}
                                    className="mt-1 w-4 h-4 text-[#2874f0] border-gray-300 focus:ring-[#2874f0]" 
                                />
                                <div className="flex-1">
                                    <span className="text-gray-900 font-medium text-sm">Cash on Delivery</span>
                                    {paymentMethod === 'COD' && (
                                        <div className="mt-4 pb-2 text-sm text-gray-500">
                                            <p className="mb-4">Pay securely with cash at the time of delivery.</p>
                                            <button 
                                                onClick={handleCheckout} 
                                                disabled={loading}
                                                className={`bg-[#fb641b] text-white font-medium uppercase text-[15px] px-10 py-3 rounded-sm shadow-sm hover:shadow-md transition-all ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
                                            >
                                                {loading ? 'Processing...' : 'Confirm Order'}
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </label>
                        </div>
                    </div>

                </div>

                {/* Right Side: Price Details */}
                <div className="w-full md:w-[350px] flex-shrink-0">
                    <div className="bg-white rounded-[2px] shadow-sm sticky top-[140px]">
                        <h3 className="text-gray-500 font-bold text-[15px] border-b border-gray-100 p-4 pl-6 uppercase tracking-wider">
                            Price Details
                        </h3>
                        <div className="p-6 space-y-5">
                            <div className="flex justify-between items-center text-sm text-gray-900">
                                <span>Price ({checkoutItems.length} items)</span>
                                <span>₹{totalAmount.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between items-center text-sm text-gray-900">
                                <span>Delivery Charges</span>
                                <span className="text-[#388e3c] font-medium flex items-center gap-1">
                                    <span className="line-through text-gray-400 font-normal">₹40</span> Free
                                </span>
                            </div>
                            <div className="flex justify-between items-center text-sm text-gray-900">
                                <span>Packaging Charge</span>
                                <span>₹29</span>
                            </div>
                            
                            <div className="border-t border-dashed border-gray-200 mt-2"></div>
                            
                            <div className="flex justify-between items-center text-lg font-bold text-gray-900 py-1">
                                <span>Amount Payable</span>
                                <span>₹{(totalAmount + 29).toLocaleString()}</span>
                            </div>
                            
                            <div className="border-t border-dashed border-gray-200 mb-2"></div>
                            
                            <div className="text-[#388e3c] font-medium text-sm pt-2">
                                Your Total Savings on this order ₹40
                            </div>
                        </div>
                    </div>
                    
                    {/* Trust Banner */}
                    <div className="mt-6 flex items-center justify-center gap-4 text-gray-500 text-sm font-medium">
                        <svg className="w-8 h-8 text-gray-400" fill="currentColor" viewBox="0 0 24 24"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z"/></svg>
                        <p className="max-w-[180px]">Safe and Secure Payments. Easy returns. 100% Authentic products.</p>
                    </div>
                </div>

            </div>
        </div>
    );
}

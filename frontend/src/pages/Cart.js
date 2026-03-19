import React, { Fragment, useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify';
import { getApiUrl } from '../utils/api';
import axios from 'axios';

export default function Cart({ cartItems, setCartItems }) {
    const [complete, setComplete] = useState(false)
    function incrementQty(item) {
        if (item.product.stock === item.qty) {
            return;
        }
        const updateitems = cartItems.map((i) => {
            if (i.product._id === item.product._id) {
                i.qty++
            }
            return i;
        })
        setCartItems(updateitems)
    }
    function decrementQty(item) {
        if (item.qty > 1) {
            const updateitems = cartItems.map((i) => {
                if (i.product._id === item.product._id) {
                    i.qty--
                }
                return i;
            })
            setCartItems(updateitems)
        }
    }
    function removedItemCard(item) {
        const updateitems = cartItems.filter((i) => i.product._id !== item.product._id);
        setCartItems(updateitems)
    }

    function palceOrderHandler() {
        axios.post(getApiUrl('/order'), cartItems)
            .then(res => {
                setCartItems([]);
                setComplete(true);
                toast.success('Order placed successfully!');
            })
            .catch(err => {
                toast.error('Failed to place order');
                console.error('Order placement Axios error:', err.message);
            });
    }


    return (
        <div className="min-h-screen bg-gray-50 pt-[120px] pb-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {cartItems.length > 0 ? (
                    <Fragment>
                        <h1 className="text-2xl sm:text-3xl font-bold text-amazon-blue mb-6 sm:mb-8 mt-10">
                            Shopping Cart <span className="text-base sm:text-lg font-normal text-gray-500 ml-2">({cartItems.length} items)</span>
                        </h1>

                        <div className="flex flex-col lg:flex-row gap-6 sm:gap-8">
                            {/* Cart Items */}
                            <div className="lg:w-2/3 space-y-4">
                                {cartItems.map((item) => (
                                    <div key={item.product._id} className="bg-white p-4 sm:p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 group hover:shadow-md transition-shadow">
                                        <div className="flex flex-row items-center gap-4 w-full sm:w-auto sm:flex-1 min-w-0">
                                            <div className="w-20 h-20 sm:w-32 sm:h-32 flex-shrink-0 bg-white rounded-lg border border-gray-50 p-2">
                                                <img
                                                    src={item.product.image || item.product.images?.[0]?.image || 'https://placehold.co/600x400?text=No+Image'}
                                                    alt={item.product.name}
                                                    className="w-full h-full object-contain transform group-hover:scale-105 transition-transform"
                                                    onError={(e) => { e.target.src = 'https://placehold.co/600x400?text=No+Image'; }}
                                                />
                                            </div>

                                            <div className="flex-1 min-w-0 text-left">
                                                <Link to={"/product/" + item.product._id} className="text-base sm:text-lg font-bold text-amazon-blue hover:text-amazon-yellow transition-colors line-clamp-2">
                                                    {item.product.name}
                                                </Link>
                                                <p className="text-amazon-blue font-bold text-lg sm:text-xl mt-1 sm:mt-2">&#x20B9;{item.product.price}</p>
                                                <p className="text-xs text-gray-400 mt-1 uppercase tracking-wider font-semibold">In Stock</p>
                                            </div>
                                        </div>

                                        <div className="flex flex-row sm:flex-col items-center justify-between w-full sm:w-auto gap-4 border-t border-gray-50 pt-4 sm:border-t-0 sm:pt-0">
                                            <div className="flex items-center border border-gray-200 rounded-lg bg-gray-50 shadow-inner">
                                                <button
                                                    onClick={() => decrementQty(item)}
                                                    className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center text-gray-600 hover:text-red-600 transition-colors font-bold"
                                                >
                                                    -
                                                </button>
                                                <input
                                                    type="number"
                                                    className="w-10 sm:w-12 text-center bg-transparent font-bold text-amazon-blue outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                                                    value={item.qty}
                                                    readOnly
                                                />
                                                <button
                                                    onClick={() => incrementQty(item)}
                                                    className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center text-gray-600 hover:text-green-600 transition-colors font-bold"
                                                >
                                                    +
                                                </button>
                                            </div>

                                            <button
                                                onClick={() => removedItemCard(item)}
                                                className="flex items-center gap-2 text-sm text-red-500 hover:text-red-700 font-medium transition-colors bg-red-50 hover:bg-red-100 sm:bg-transparent px-3 py-1.5 sm:p-0 rounded-md"
                                            >
                                                <i className="fa fa-trash"></i>
                                                <span>Remove</span>
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Order Summary */}
                            <div className="lg:w-1/3">
                                <div className="bg-white p-5 sm:p-6 rounded-xl shadow-sm border border-gray-100 lg:sticky lg:top-24 mt-4 lg:mt-0">
                                    <h4 className="text-lg sm:text-xl font-bold text-amazon-blue mb-5 sm:mb-6">Order Summary</h4>

                                    <div className="space-y-4 mb-5 sm:mb-6">
                                        <div className="flex justify-between text-gray-600 text-sm sm:text-base">
                                            <span>Subtotal ({cartItems.reduce((acc, item) => (acc + item.qty), 0)} units)</span>
                                            <span className="font-bold text-amazon-blue">&#x20B9;{cartItems.reduce((acc, item) => (acc + item.product.price * item.qty), 0)}</span>
                                        </div>
                                        <div className="flex justify-between text-gray-600 text-sm sm:text-base border-b border-gray-50 pb-4">
                                            <span>Shipping</span>
                                            <span className="text-green-600 font-bold uppercase text-xs sm:text-sm flex items-center">Free</span>
                                        </div>
                                    </div>

                                    <div className="flex justify-between items-end mb-6 sm:mb-8">
                                        <span className="text-base sm:text-lg font-bold text-amazon-blue">Total</span>
                                        <span className="text-2xl sm:text-3xl font-extrabold text-amazon-blue truncate ml-4">
                                            &#x20B9;{cartItems.reduce((acc, item) => (acc + item.product.price * item.qty), 0)}
                                        </span>
                                    </div>

                                    <Link
                                        to="/checkout"
                                        className="w-full bg-amazon-yellow hover:bg-yellow-500 text-amazon-blue font-bold py-3 sm:py-4 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 transform hover:-translate-y-0.5 flex items-center justify-center text-sm sm:text-base"
                                    >
                                        Proceed to Checkout
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </Fragment>
                ) : (
                    <div className="text-center py-10 sm:py-20 px-2">
                        {!complete ? (
                            <div className="bg-white p-6 sm:p-12 rounded-2xl shadow-sm border border-gray-100 w-full max-w-md mx-auto">
                                <i className="fa fa-shopping-cart text-5xl sm:text-6xl text-gray-200 mb-4 sm:mb-6"></i>
                                <h2 className="text-2xl sm:text-3xl font-bold text-amazon-blue mb-3 sm:mb-4">Your Cart is Empty!</h2>
                                <p className="text-sm sm:text-base text-gray-500 mb-6 sm:mb-8">Looks like you haven't added anything to your cart yet.</p>
                                <Link to="/" className="inline-block w-full sm:w-auto bg-amazon-yellow hover:bg-yellow-500 text-amazon-blue font-bold py-3 px-8 rounded-lg transition-all shadow-sm hover:shadow-md">
                                    Start Shopping
                                </Link>
                            </div>
                        ) : (
                            <div className="bg-white p-6 sm:p-12 rounded-2xl shadow-sm border border-green-100 w-full max-w-md mx-auto animate-fadeIn">
                                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
                                    <i className="fa fa-check text-3xl sm:text-4xl text-green-600"></i>
                                </div>
                                <h2 className="text-2xl sm:text-3xl font-bold text-green-700 mb-3 sm:mb-4">Order Completed!</h2>
                                <p className="text-sm sm:text-base text-gray-600 mb-6 sm:mb-8">Your order has been placed successfully. Thank you for shopping with us!</p>
                                <Link to="/" className="inline-block w-full sm:w-auto bg-amazon-blue hover:bg-blue-900 text-white font-bold py-3 px-8 rounded-lg transition-all shadow-sm hover:shadow-md">
                                    Continue Shopping
                                </Link>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    )
}

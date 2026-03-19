import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Search() {
    const [keyword, SetKeyword] = useState("");
    const navigate = useNavigate();

    const searchHandler = (e) => {
        if (e) e.preventDefault();
        if (keyword.trim()) {
            navigate('/search?keyword=' + keyword)
        }
    }
    return (
        <form onSubmit={searchHandler} className="relative flex w-full">
            <input
                type="text"
                className="w-full bg-white border-0 rounded-l px-4 py-2 outline-none text-gray-800 placeholder-gray-400 text-sm"
                placeholder="Search for Products, Brands and More"
                onChange={(e) => SetKeyword(e.target.value)}
            />
            <button
                type="submit"
                className="bg-white hover:bg-gray-50 transition-colors px-5 rounded-r flex items-center justify-center"
                aria-label="Search"
            >
                <svg className="w-5 h-5 text-[#2874f0]" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                    <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
                </svg>
            </button>
        </form>
    )
}

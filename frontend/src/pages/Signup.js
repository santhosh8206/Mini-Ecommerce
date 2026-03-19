import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Signup() {
    const [mobile, setMobile] = useState('');
    const [isFocused, setIsFocused] = useState(false);

    return (
        <div className="min-h-screen bg-[#f1f3f6] pt-[150px] pb-12 flex justify-center">
            
            <div className="flex bg-white shadow-[0_2px_4px_0_rgba(0,0,0,0.1)] rounded-sm overflow-hidden w-[850px] h-[528px]">
                
                {/* LEFT BLUE PANEL */}
                <div className="w-[40%] bg-[#2874f0] p-10 flex flex-col justify-between relative text-white">
                    <div>
                        <h1 className="text-[28px] font-medium leading-tight mb-4 tracking-tight">
                            Looks like you're<br/>new here!
                        </h1>
                        <p className="text-[18px] text-gray-200 leading-snug pr-4 text-[#dbe3f5]">
                            Sign up with your mobile number to get started
                        </p>
                    </div>
                    {/* Illustration at the bottom */}
                    <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 w-[80%] flex justify-center">
                        <img 
                            src="https://static-assets-web.flixcart.com/fk-p-linchpin-web/fk-cp-zion/img/login_img_c4a81e.png" 
                            alt="Login Illustration" 
                            className="object-contain"
                        />
                    </div>
                </div>

                {/* RIGHT FORM PANEL */}
                <div className="w-[60%] px-12 pt-14 pb-8 flex flex-col relative">
                    
                    {/* Floating Label Input Group */}
                    <div className="relative mb-8 w-full">
                        <input
                            type="text"
                            value={mobile}
                            onChange={(e) => setMobile(e.target.value)}
                            onFocus={() => setIsFocused(true)}
                            onBlur={() => setIsFocused(false)}
                            className="w-full text-[15px] pt-4 pb-1 border-b-[1px] outline-none transition-colors border-gray-300 focus:border-[#2874f0]"
                        />
                        <label 
                            className={`absolute left-0 transition-all duration-200 pointer-events-none text-gray-400
                            ${(isFocused || mobile.length > 0) ? 'top-[-8px] text-[12px]' : 'top-3 text-[15px]'}`}
                        >
                            Enter Mobile number
                        </label>
                    </div>

                    {/* Terms text */}
                    <div className="text-[12px] text-[#878787] mb-4">
                        By continuing, you agree to Flipkart's <a href="#" className="text-[#2874f0] hover:underline">Terms of Use</a> and <a href="#" className="text-[#2874f0] hover:underline">Privacy Policy</a>.
                    </div>

                    {/* Continue Button */}
                    <button className="w-full bg-[#fb641b] text-white font-medium text-[15px] py-3.5 rounded shadow-[0_1px_2px_0_rgba(0,0,0,0.2)] mb-4 hover:bg-[#f65a11] transition-colors">
                        CONTINUE
                    </button>

                    {/* Existing User button */}
                    <Link to="/login" className="mt-auto w-full bg-white text-[#2874f0] font-medium text-[15px] py-3.5 rounded shadow-[0_2px_4px_0_rgba(0,0,0,0.2)] text-center hover:shadow-[0_4px_6px_0_rgba(0,0,0,0.15)] transition-shadow">
                        Existing User? Log in
                    </Link>
                </div>

            </div>
            
        </div>
    );
}

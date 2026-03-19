import React from 'react'
import { Link } from 'react-router-dom'

export default function Footer() {
    return (
        <footer className="bg-[#172337] mt-auto w-full pt-10 text-white font-sans">
            <div className="max-w-[1300px] mx-auto px-4">
                
                {/* ── Top Section: Links & Addresses ── */}
                <div className="flex flex-col lg:flex-row justify-between pb-10 border-b border-gray-700">
                    
                    {/* Left Side: 4 Link Columns */}
                    <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 lg:mb-0 lg:pr-12 lg:border-r border-gray-700">
                        {/* ABOUT */}
                        <div>
                            <h4 className="text-[#878787] text-[12px] font-normal uppercase mb-3">About</h4>
                            <ul className="space-y-2 text-[12px] font-semibold text-white flex flex-col items-start">
                                <li><Link to="/page/contact-us" className="hover:underline">Contact Us</Link></li>
                                <li><Link to="/page/about-us" className="hover:underline">About Us</Link></li>
                                <li><Link to="/page/careers" className="hover:underline">Careers</Link></li>
                                <li><Link to="/page/flipkart-stories" className="hover:underline">Flipkart Stories</Link></li>
                                <li><Link to="/page/press" className="hover:underline">Press</Link></li>
                                <li><Link to="/page/corporate-information" className="hover:underline">Corporate Information</Link></li>
                            </ul>
                        </div>
                        
                        {/* HELP */}
                        <div>
                            <h4 className="text-[#878787] text-[12px] font-normal uppercase mb-3">Help</h4>
                            <ul className="space-y-2 text-[12px] font-semibold text-white flex flex-col items-start">
                                <li><Link to="/page/payments" className="hover:underline">Payments</Link></li>
                                <li><Link to="/page/shipping" className="hover:underline">Shipping</Link></li>
                                <li><Link to="/page/cancellation-and-returns" className="hover:underline">Cancellation & Returns</Link></li>
                                <li><Link to="/page/faq" className="hover:underline">FAQ</Link></li>
                                <li><Link to="/page/report-infringement" className="hover:underline">Report Infringement</Link></li>
                            </ul>
                        </div>
                        
                        {/* CONSUMER POLICY */}
                        <div>
                            <h4 className="text-[#878787] text-[12px] font-normal uppercase mb-3">Consumer Policy</h4>
                            <ul className="space-y-2 text-[12px] font-semibold text-white flex flex-col items-start">
                                <li><Link to="/page/cancellation-and-returns" className="hover:underline">Cancellation & Returns</Link></li>
                                <li><Link to="/page/terms-of-use" className="hover:underline">Terms Of Use</Link></li>
                                <li><Link to="/page/security" className="hover:underline">Security</Link></li>
                                <li><Link to="/page/privacy" className="hover:underline">Privacy</Link></li>
                                <li><Link to="/page/sitemap" className="hover:underline">Sitemap</Link></li>
                                <li><Link to="/page/grievance-redressal" className="hover:underline">Grievance Redressal</Link></li>
                                <li><Link to="/page/epr-compliance" className="hover:underline">EPR Compliance</Link></li>
                            </ul>
                        </div>
                        
                        {/* SOCIAL */}
                        <div>
                            <h4 className="text-[#878787] text-[12px] font-normal uppercase mb-3">Social</h4>
                            <ul className="space-y-2 text-[12px] font-semibold text-white flex flex-col items-start">
                                <li><a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:underline">Facebook</a></li>
                                <li><a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:underline">Twitter</a></li>
                                <li><a href="https://youtube.com" target="_blank" rel="noreferrer" className="hover:underline">YouTube</a></li>
                            </ul>
                        </div>
                    </div>
                    
                    {/* Right Side: Addresses */}
                    <div className="lg:w-[480px] grid grid-cols-1 md:grid-cols-2 gap-8 lg:pl-12">
                        {/* Mail Us */}
                        <div>
                            <h4 className="text-[#878787] text-[12px] font-normal uppercase mb-3">Mail Us:</h4>
                            <div className="text-[12px] text-white leading-relaxed">
                                <p>Flipkart Internet Private Limited,</p>
                                <p>Buildings Alyssa, Begonia &</p>
                                <p>Clove Embassy Tech Village,</p>
                                <p>Outer Ring Road, Devarabeesanahalli Village,</p>
                                <p>Bengaluru, 560103,</p>
                                <p>Karnataka, India</p>
                            </div>
                        </div>

                        {/* Registered Office */}
                        <div>
                            <h4 className="text-[#878787] text-[12px] font-normal uppercase mb-3">Registered Office Address:</h4>
                            <div className="text-[12px] text-white leading-relaxed">
                                <p>Flipkart Internet Private Limited,</p>
                                <p>Buildings Alyssa, Begonia &</p>
                                <p>Clove Embassy Tech Village,</p>
                                <p>Outer Ring Road, Devarabeesanahalli Village,</p>
                                <p>Bengaluru, 560103,</p>
                                <p>Karnataka, India</p>
                                <p>CIN : U51109KA2012PTC066107</p>
                                <p>Telephone: <span className="text-[#2874f0]">044-45614700</span> / <span className="text-[#2874f0]">044-67415800</span></p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>

            {/* ── Bottom Section: Horizontal Links & Logos ── */}
            <div className="flex flex-wrap items-center justify-between px-8 py-6 text-[12px] text-white max-w-[1300px] mx-auto font-semibold gap-y-4">
                
                <div className="flex flex-wrap items-center gap-6 xl:gap-8">
                    <Link to="/page/become-a-seller" className="flex items-center gap-2 hover:underline">
                        <svg className="w-4 h-4 text-[#ffe500]" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" /></svg>
                        Become a Seller
                    </Link>
                    <Link to="/page/advertise" className="flex items-center gap-2 hover:underline">
                        <svg className="w-4 h-4 text-[#ffe500]" fill="currentColor" viewBox="0 0 24 24"><path d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" /></svg>
                        Advertise
                    </Link>
                    <Link to="/page/gift-cards" className="flex items-center gap-2 hover:underline">
                        <svg className="w-4 h-4 text-[#ffe500]" fill="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        Gift Cards
                    </Link>
                    <Link to="/page/help-center" className="flex items-center gap-2 hover:underline">
                        <svg className="w-4 h-4 text-[#ffe500]" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" /></svg>
                        Help Center
                    </Link>
                </div>

                <div className="flex-shrink-0 font-normal text-center">
                    &copy; 2007-{new Date().getFullYear()} Flipkart.com
                </div>

                <div className="flex items-center flex-shrink-0">
                    {/* Dummy payment logos replicating the visual aspect */}
                    <img src="https://static-assets-web.flixcart.com/batman-returns/batman-returns/p/images/payment-method-c454fb.svg" alt="Payment methods" className="h-5" />
                </div>
                
            </div>
        </footer>
    )
}

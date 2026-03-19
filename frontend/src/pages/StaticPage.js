import React from 'react';
import { useParams, Link } from 'react-router-dom';

export default function StaticPage() {
    const { slug } = useParams();
    
    // Format slug into professional title (e.g. "contact-us" -> "Contact Us")
    const title = slug
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');

    return (
        <div className="min-h-screen bg-[#f1f3f6] pt-[120px] pb-12">
            <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row gap-6">
                
                {/* Side Navigation Block */}
                <div className="md:w-64 flex-shrink-0">
                    <div className="bg-white rounded-sm shadow-sm border border-gray-100 p-5 sticky top-[140px]">
                        <h3 className="font-bold text-gray-900 border-b border-gray-100 pb-3 mb-4 uppercase text-sm tracking-wide">Help & Information</h3>
                        <ul className="space-y-4 text-[13px] text-gray-600 font-semibold">
                            <li><Link to="/page/about-us" className="hover:text-[#2874f0] transition-colors block">About Us</Link></li>
                            <li><Link to="/page/contact-us" className="hover:text-[#2874f0] transition-colors block">Contact Us</Link></li>
                            <li><Link to="/page/careers" className="hover:text-[#2874f0] transition-colors block">Careers</Link></li>
                            <li><Link to="/page/cancellation-and-returns" className="hover:text-[#2874f0] transition-colors block">Cancellation & Returns</Link></li>
                            <li><Link to="/page/terms-of-use" className="hover:text-[#2874f0] transition-colors block">Terms Of Use</Link></li>
                            <li><Link to="/page/privacy" className="hover:text-[#2874f0] transition-colors block">Privacy Policy</Link></li>
                            <li><Link to="/page/faq" className="hover:text-[#2874f0] transition-colors block">FAQ & Help Center</Link></li>
                        </ul>
                    </div>
                </div>

                {/* Main Content Area */}
                <div className="flex-1">
                    <div className="bg-white rounded-sm shadow-sm border border-gray-100 p-8 min-h-[500px]">
                        <h1 className="text-[28px] font-medium text-gray-900 mb-2">{title}</h1>
                        <p className="text-xs text-gray-500 mb-8 border-b border-gray-100 pb-5 font-medium">EFFECTIVE FROM: October 2023</p>
                        
                        <div className="space-y-6 text-gray-800 leading-relaxed text-[15px]">
                            <p>
                                Welcome to the official page for <strong>{title}</strong>. This section contains relevant information regarding our policies, operational guidelines, corporate communications, or help center resources.
                            </p>
                            <p>
                                Our trust & safety team is continuously updating this section to ensure compliance and full transparency with our user base. Please check back later for detailed, finalized legal documentation and terms.
                            </p>
                            <p>
                                If you need immediate assistance regarding {title.toLowerCase()} or have experienced an issue, please reach out directly to our customer support team via our verified help portal, or utilize the contact numbers provided at the bottom of the page.
                            </p>
                            
                            <div className="bg-[#f0f5ff] border-l-[3px] border-[#2874f0] p-4 mt-10 rounded-r-md">
                                <h4 className="font-bold text-[#2874f0] mb-1.5 text-sm">Automated Route Support Notice</h4>
                                <p className="text-[13px] text-gray-700 leading-relaxed">
                                    This is a dynamically generated placeholder page automatically serving the <code>/page/{slug}</code> route request in this functional e-commerce clone demonstration. Real platform pages would fetch comprehensive markdown content mapped to this slug string from the backend server!
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
                
            </div>
        </div>
    );
}

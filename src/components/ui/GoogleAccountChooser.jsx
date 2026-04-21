import React, { useEffect } from 'react';

const GoogleAccountChooser = ({ isOpen, onClose, onSelect }) => {
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    if (!isOpen) return null;

    const mockAccounts = [
        { id: 1, name: "Bvn Charan", email: "bvncharan2007@gmail.com", avatar: "B", color: "bg-orange-500" },
        { id: 2, name: "CHARAN REDDY EDLA", email: "charanreddyedla@gmail.com", avatar: "C", color: "bg-blue-600", image: true },
        { id: 3, name: "", email: "24r21a05cz@mlrit.ac.in", avatar: "B", color: "bg-slate-400" },
        { id: 4, name: "BVN Charan Kumar", email: "bvncharankumar@gmail.com", avatar: "B", color: "bg-violet-600" }
    ];

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in">
            <div className="w-full h-full max-w-[1040px] max-h-[700px] flex flex-col bg-[#1f1f1f] md:rounded-3xl overflow-hidden relative border border-[#3c4043] animate-scale-in">
                {/* Header */}
                <div className="flex items-center px-6 py-4 border-b border-[#3c4043]">
                    <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                        <path d="M1 1h22v22H1z" fill="none"/>
                    </svg>
                    <span className="text-[#e3e3e3] font-medium text-[15px]">Sign in with Google</span>
                    
                    {/* Close button for mock context so users aren't trapped */}
                    <button onClick={onClose} className="ml-auto text-gray-400 hover:text-white p-1">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                </div>

                <div className="flex-1 flex flex-col md:flex-row overflow-y-auto">
                    {/* Left Column */}
                    <div className="w-full md:w-[45%] p-10 md:p-12 pr-4 flex flex-col pt-16">
                        <h1 className="text-4xl font-normal text-[#e3e3e3] mb-3">Choose an account</h1>
                        <p className="text-[#e3e3e3] text-[16px]">
                            to continue to <span className="text-[#8ab4f8] font-medium">Travel Darshak</span>
                        </p>
                    </div>

                    {/* Right Column */}
                    <div className="w-full md:w-[55%] p-6 md:p-12 pl-4 pt-10 md:pt-16">
                        <div className="flex flex-col w-full max-w-[430px]">
                            {mockAccounts.map((account, index) => (
                                <button
                                    key={account.id}
                                    onClick={() => onSelect(account)}
                                    className={`flex items-center gap-4 py-[14px] px-2 hover:bg-[#303134] transition-colors text-left group border-b border-[#3c4043] ${index === 0 ? 'border-t border-[#3c4043]' : ''}`}
                                >
                                    <div className={`w-8 h-8 rounded-full ${account.color} text-white flex items-center justify-center font-medium text-sm flex-shrink-0 overflow-hidden`}>
                                        {account.image ? (
                                            <div className="w-full h-full bg-slate-300">
                                                <img src="https://ui-avatars.com/api/?name=C+E&background=random" alt="avatar" className="w-full h-full object-cover" />
                                            </div>
                                        ) : account.avatar}
                                    </div>
                                    <div className="flex flex-col overflow-hidden">
                                        {account.name && <span className="font-medium text-[#e3e3e3] text-[14px] leading-5">{account.name}</span>}
                                        <span className={`text-[14px] leading-5 ${account.name ? 'text-[#9aa0a6]' : 'text-[#e3e3e3] font-medium mt-[2px]'}`}>{account.email}</span>
                                    </div>
                                </button>
                            ))}
                            
                            <button
                                onClick={() => onSelect({ name: "New User", email: `user${Math.floor(Math.random() * 1000)}@gmail.com` })}
                                className="flex items-center gap-4 py-4 px-2 hover:bg-[#303134] transition-colors border-b border-[#3c4043] text-left"
                            >
                                <div className="w-8 h-8 rounded-full flex items-center justify-center text-[#9aa0a6] flex-shrink-0">
                                    <svg viewBox="0 0 24 24" className="w-[20px] h-[20px]" fill="currentColor">
                                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/>
                                    </svg>
                                </div>
                                <span className="font-medium text-[#e3e3e3] text-[14px]">Use another account</span>
                            </button>

                            <div className="mt-12 text-[#9aa0a6] text-[13px] leading-relaxed pr-8">
                                Before using this app, you can review Travel Darshak's <a href="#" className="text-[#8ab4f8] hover:underline hover:text-[#aecbfa]">Privacy Policy</a> and <a href="#" className="text-[#8ab4f8] hover:underline hover:text-[#aecbfa]">Terms of Service</a>.
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="flex flex-col sm:flex-row justify-between items-center px-6 md:px-10 py-5 bg-[#1f1f1f] text-[#9aa0a6] text-[12px] absolute bottom-0 w-full">
                    <div className="flex items-center mb-4 sm:mb-0 cursor-pointer hover:bg-[#303134] px-2 py-1 rounded">
                        English (United States)
                        <svg className="w-4 h-4 ml-2" fill="currentColor" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg>
                    </div>
                    <div className="flex gap-6">
                        <a href="#" className="hover:bg-[#303134] px-2 py-1 rounded">Help</a>
                        <a href="#" className="hover:bg-[#303134] px-2 py-1 rounded">Privacy</a>
                        <a href="#" className="hover:bg-[#303134] px-2 py-1 rounded">Terms</a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GoogleAccountChooser;

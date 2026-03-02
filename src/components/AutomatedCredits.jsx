import React from 'react';

export default function AutomatedCredits() {
    return (
        <section className="py-24 bg-white border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-16 items-center">

                    {/* Visual Coins & Return Arrow */}
                    <div className="relative order-2 lg:order-1 flex justify-center perspective-1000">
                        <div className="absolute inset-0 bg-brand-green opacity-5 blur-3xl rounded-full"></div>

                        <div className="relative z-10 w-full max-w-[360px]">
                            {/* Badge 2025 Update */}
                            <div className="absolute -top-6 -left-6 bg-brand-gold text-white font-black font-display text-lg px-6 py-4 rounded-xl shadow-2xl transform -rotate-12 z-40 border-2 border-yellow-200">
                                <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-ping"></div>
                                <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></div>
                                2025 Update
                            </div>

                            {/* Stack of Coins Mockup */}
                            <div className="relative flex flex-col items-center mt-10">
                                {/* Fake 3D Coins Stack */}
                                <div className="w-48 h-10 bg-brand-gold rounded-[50%] border-4 border-yellow-600 shadow-[0_10px_0_#b45309]"></div>
                                <div className="w-48 h-10 bg-brand-gold rounded-[50%] border-4 border-yellow-600 shadow-[0_10px_0_#b45309] -mt-5"></div>
                                <div className="w-48 h-10 bg-brand-gold rounded-[50%] border-4 border-yellow-600 shadow-[0_10px_0_#b45309] -mt-5"></div>
                                <div className="w-48 h-10 bg-brand-gold rounded-[50%] border-4 border-yellow-600 shadow-[0_10px_0_#b45309] -mt-5 relative z-10 flex flex-col items-center justify-center">
                                    {/* Coin Surface Detail */}
                                    <div className="w-24 h-5 rounded-[50%] border-2 border-yellow-600 opacity-50 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
                                </div>

                                {/* Circular Green Return Arrow around coins */}
                                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] z-20 pointer-events-none drop-shadow-[0_15px_15px_rgba(30,86,49,0.5)]">
                                    <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full transform -rotate-45">
                                        <path d="M100 20C55.8172 20 20 55.8172 20 100C20 144.183 55.8172 180 100 180" stroke="#1E5631" strokeWidth="24" strokeLinecap="round" />
                                        <path d="M90 190L120 160L90 130" stroke="#1E5631" strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Text Content */}
                    <div className="order-1 lg:order-2">
                        <h2 className="text-3xl md:text-5xl font-display font-bold text-gray-900 tracking-tight mb-8">
                            Автоматический возврат средств <br className="hidden md:block" /> <span className="text-gray-400 text-2xl md:text-4xl">(Automated Credits)</span>
                        </h2>

                        <ul className="space-y-6">
                            <li className="flex gap-4 p-5 bg-gray-50 rounded-2xl border border-gray-100">
                                <div className="w-8 h-8 rounded-full bg-red-100 text-red-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12"></path></svg>
                                </div>
                                <div>
                                    <p className="text-gray-900 font-medium text-lg leading-snug">
                                        Ручное оспаривание лидов (Manual Dispute) <strong className="text-red-500">отключено</strong>.
                                    </p>
                                </div>
                            </li>

                            <li className="flex gap-4 p-5 bg-gray-50 rounded-2xl border border-gray-100">
                                <div className="w-8 h-8 rounded-full bg-brand-green/20 text-brand-green flex items-center justify-center flex-shrink-0 mt-0.5">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                </div>
                                <div>
                                    <p className="text-gray-800 font-medium text-lg leading-snug">
                                        Система теперь <strong className="text-brand-green">автоматически распознает</strong> спам, ошибочные номера и звонки не из вашего региона.
                                    </p>
                                </div>
                            </li>

                            <li className="flex gap-4 p-5 bg-brand-green/10 rounded-2xl border border-brand-green/20 relative overflow-hidden group hover:bg-brand-green/20 transition-colors">
                                <div className="absolute right-0 bottom-0 opacity-10 transform translate-x-1/4 translate-y-1/4">
                                    <svg className="w-32 h-32 text-brand-green" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" /></svg>
                                </div>
                                <div className="w-8 h-8 rounded-full bg-brand-green text-white flex items-center justify-center flex-shrink-0 mt-0.5 shadow-md z-10">
                                    <span className="font-bold text-lg">$</span>
                                </div>
                                <div className="z-10">
                                    <p className="text-brand-green font-bold text-xl leading-snug">
                                        Кредиты (возврат денег) за некачественные лиды начисляются на баланс аккаунта автоматически.
                                    </p>
                                </div>
                            </li>
                        </ul>

                    </div>
                </div>
            </div>
        </section>
    );
}

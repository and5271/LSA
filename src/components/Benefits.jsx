import React from 'react';

export default function Benefits() {
    return (
        <section className="py-24 bg-gray-50 border-b border-gray-100 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-5xl font-display font-bold text-gray-900 mb-6 tracking-tight">
                        Платите за звонки, <span className="text-google-blue">а не за клики</span>
                    </h2>
                </div>

                <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-stretch">
                    {/* Google Ads (PPC) Card */}
                    <div className="bg-white rounded-3xl p-8 lg:p-10 border border-t-4 border-gray-200 border-t-red-400 shadow-sm flex flex-col items-center text-center relative overflow-hidden group hover:shadow-md transition-shadow">
                        <h3 className="text-2xl font-bold font-display text-gray-800 mb-8 z-10">Google Ads (PPC)</h3>

                        <div className="relative w-full aspect-video mb-10 z-10 select-none">
                            <img src="/ppc_illustration.png?v=3" alt="Google Ads PPC Clicks" className="w-full h-full object-cover rounded-xl drop-shadow-lg" onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/400x300/f8f9fa/ef4444?text=PPC+Illustration" }} />
                        </div>

                        <div className="mt-auto w-full z-10 space-y-4 text-left">
                            <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-red-50/50 transition-colors">
                                <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0 mt-0.5 text-red-500">
                                    <span className="font-bold text-lg leading-none">-</span>
                                </div>
                                <div>
                                    <strong className="text-gray-900 block mb-1">Оплата за клики</strong>
                                    <span className="text-gray-600 text-sm">Бюджет списывается даже если клиент случайно нажал, не позвонил поверхстно изучил сайт и ушел к конкурентам.</span>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-red-50/50 transition-colors">
                                <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0 mt-0.5 text-red-500">
                                    <span className="font-bold text-lg leading-none">-</span>
                                </div>
                                <div>
                                    <strong className="text-gray-900 block mb-1">Риск скликивания</strong>
                                    <span className="text-gray-600 text-sm">Высокая вероятность скликивания бюджета ботами или конкурентами.</span>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-red-50/50 transition-colors">
                                <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0 mt-0.5 text-red-500">
                                    <span className="font-bold text-lg leading-none">-</span>
                                </div>
                                <div>
                                    <strong className="text-gray-900 block mb-1">Ниже в выдаче</strong>
                                    <span className="text-gray-600 text-sm">Блок PPC находится под блоком LSA, теряя самую горячую аудиторию.</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Local Services Ads (LSA) Card */}
                    <div className="bg-white rounded-3xl p-8 lg:p-10 border border-t-4 border-gray-200 border-t-brand-green shadow-xl flex flex-col items-center text-center relative overflow-hidden group hover:-translate-y-1 transition-transform">
                        <div className="absolute inset-0 bg-gradient-to-b from-green-50/50 to-transparent z-0"></div>

                        <h3 className="text-2xl font-bold font-display text-brand-green mb-8 z-10">Local Services Ads (LSA)</h3>

                        <div className="relative w-full aspect-video mb-10 z-10 select-none">
                            <div className="absolute inset-0 bg-brand-green blur-[60px] opacity-20 rounded-full"></div>
                            <img src="/lsa_illustration.png?v=3" alt="Google LSA Phone Calls" className="w-full h-full object-cover rounded-xl drop-shadow-2xl relative z-10" onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/400x300/f8f9fa/1E5631?text=LSA+Illustration" }} />
                        </div>

                        <div className="mt-auto w-full z-10 space-y-4 text-left">
                            <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-green-50/50 transition-colors">
                                <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5 text-brand-green">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                                </div>
                                <div>
                                    <strong className="text-gray-900 block mb-1">Модель Pay-Per-Lead</strong>
                                    <span className="text-gray-600 text-sm">Бюджет списывается только за реальные контакты (звонки и сообщения).</span>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-green-50/50 transition-colors">
                                <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5 text-brand-green">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
                                </div>
                                <div>
                                    <strong className="text-gray-900 block mb-1">Доверие</strong>
                                    <span className="text-gray-600 text-sm">Клиенты видят бейдж 'Google Verified' и доверяют вам больше.</span>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-green-50/50 transition-colors">
                                <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5 text-brand-green">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>
                                </div>
                                <div>
                                    <strong className="text-gray-900 block mb-1">Приоритет</strong>
                                    <span className="text-gray-600 text-sm">LSA показывается выше стандартной рекламы и органической выдачи.</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

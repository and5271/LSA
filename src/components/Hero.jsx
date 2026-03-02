import React from 'react';

export default function Hero({ onOpenModal }) {
    return (
        <section className="relative bg-white pt-24 pb-32 overflow-hidden border-b border-gray-100">

            {/* Decorative background elements (Slide 1 style) */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
                <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#E8F0FE] rounded-full blur-3xl opacity-50"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#E6F4EA] rounded-full blur-3xl opacity-50"></div>
                {/* Subtle tech lines/circuits background pattern could go here */}
            </div>

            <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
                <div className="grid lg:grid-cols-12 gap-12 items-center">

                    {/* Text Content */}
                    <div className="lg:col-span-7 flex flex-col items-start text-left space-y-8">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-brand-gold bg-yellow-50 text-brand-gold font-bold text-sm uppercase tracking-wide">
                            <span>2025/2026 Guide</span>
                        </div>

                        <h1 className="text-4xl md:text-5xl lg:text-7xl font-display font-bold text-brand-green leading-[1.1] tracking-tight">
                            Google Local Services Ads (LSA): <br className="hidden md:block" />
                            <span className="text-gray-900">Ваш путь в ТОП поиска США</span>
                        </h1>

                        <p className="text-xl md:text-2xl text-gray-600 leading-relaxed max-w-2xl font-medium">
                            Полное руководство по регистрации и запуску для бизнеса по ремонту бытовой техники (Appliance Repair).
                        </p>

                        <div className="pt-4 flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                            <button
                                onClick={onOpenModal}
                                className="bg-brand-green hover:bg-[#154225] text-white px-8 py-4 rounded-xl font-bold text-lg shadow-xl shadow-green-900/20 transition-all transform hover:-translate-y-1 hover:shadow-2xl flex items-center justify-center gap-3 w-full sm:w-auto"
                            >
                                Оставить заявку на подключение
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                            </button>
                        </div>
                    </div>

                    {/* Image Content */}
                    <div className="lg:col-span-5 relative w-full flex justify-center lg:justify-end mt-12 lg:mt-0">
                        {/* Phone Mockup with Green glow behind */}
                        <div className="relative w-full max-w-[420px] mx-auto z-10">
                            <div className="absolute inset-0 bg-green-500 rounded-full blur-[80px] opacity-20 z-0"></div>
                            <img
                                src="/hero_phone_slavic.png?v=2"
                                alt="Google Local Services Ads Hero Mockup"
                                className="w-full h-auto rounded-[3rem] shadow-2xl relative z-20 border-8 border-gray-900 object-cover aspect-[9/16]" onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.src = "https://placehold.co/400x800/f8f9fa/1E5631?text=Phone+Mockup+Here"
                                }}
                            />
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}

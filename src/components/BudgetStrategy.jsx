import React from 'react';

export default function BudgetStrategy() {
    return (
        <section className="py-24 bg-white border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row gap-16 items-center">

                    {/* Visual Sliders/Toggle */}
                    <div className="w-full lg:w-5/12 bg-gray-50 rounded-[3rem] p-8 md:p-12 border border-gray-200 shadow-inner relative flex justify-center">
                        {/* Abstract UI representation */}
                        <div className="w-full max-w-[320px] space-y-8 relative z-10 perspective-1000">

                            {/* Weekly Budget Input */}
                            <div className="bg-white p-4 rounded-2xl shadow-lg border border-gray-100 transform -rotate-2">
                                <div className="text-xs text-gray-500 font-bold uppercase tracking-wide mb-2">Weekly Budget</div>
                                <div className="flex justify-between items-center bg-gray-50 p-3 rounded-xl border border-gray-200">
                                    <span className="text-2xl font-bold text-gray-900">$210</span>
                                    <span className="text-gray-400 font-bold text-xl">$</span>
                                </div>
                                <div className="mt-3 w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                                    <div className="h-full bg-brand-green w-[40%]"></div>
                                </div>
                            </div>

                            {/* Maximize Leads Slider Concept */}
                            <div className="bg-brand-green p-6 rounded-3xl shadow-2xl border border-[#154225] transform rotate-3">
                                <div className="flex justify-between items-center mb-6">
                                    <div className="text-sm text-green-100 font-bold uppercase tracking-wide">Strategy</div>
                                    <div className="w-8 h-4 bg-[#154225] rounded-full relative">
                                        <div className="absolute right-0.5 top-0.5 w-3 h-3 bg-brand-gold rounded-full"></div>
                                    </div>
                                </div>

                                {/* Custom 3D Slider graphic */}
                                <div className="relative w-full h-12 bg-[#154225] rounded-full shadow-inner p-1 flex items-center mb-2">
                                    <div className="absolute left-4 right-4 h-1 bg-green-500/20 top-1/2 -translate-y-1/2 rounded-full"></div>
                                    <div className="absolute top-1/2 left-4 h-1 bg-brand-gold -translate-y-1/2 rounded-full w-[70%] z-0"></div>
                                    <div className="absolute top-[-10px] left-[70%] w-6 h-14 bg-gradient-to-r from-brand-gold to-yellow-600 rounded-lg shadow-[0_5px_15px_rgba(0,0,0,0.4)] z-10 -ml-3 flex items-center justify-center">
                                        <div className="w-1 h-6 bg-yellow-200/50 rounded-full"></div>
                                    </div>
                                </div>
                                <div className="text-center text-white font-bold tracking-wide mt-4">Maximize Leads</div>
                            </div>
                        </div>

                        {/* Decorative floating bits */}
                        <div className="absolute -top-6 -right-6 w-24 h-24 bg-brand-gold opacity-10 rounded-full blur-xl"></div>
                        <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-brand-green opacity-10 rounded-full blur-xl"></div>
                    </div>

                    {/* Text Content */}
                    <div className="w-full lg:w-7/12">
                        <h2 className="text-3xl md:text-5xl font-display font-bold text-gray-900 tracking-tight mb-8">
                            Бюджет и <span className="text-brand-green">Стратегия ставок</span>
                        </h2>

                        <ul className="space-y-6">
                            <li className="flex items-start gap-4 p-5 bg-white rounded-2xl border border-gray-100 shadow-sm transition-shadow hover:shadow-md">
                                <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center flex-shrink-0 border border-green-100 mt-0.5">
                                    <span className="text-xl">💰</span>
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 text-lg">Стартовый бюджет</h4>
                                    <p className="text-gray-600 mt-1">Рекомендуем устанавливать бюджет <strong className="text-gray-900">$30–$50 в день</strong> для начала. Обратите внимание: в системе бюджет всегда устанавливается на неделю (Weekly Budget).</p>
                                </div>
                            </li>

                            <li className="flex items-start gap-4 p-5 bg-white rounded-2xl border border-gray-100 shadow-sm transition-shadow hover:shadow-md">
                                <div className="w-12 h-12 rounded-xl bg-yellow-50 flex items-center justify-center flex-shrink-0 border border-yellow-100 mt-0.5">
                                    <svg className="w-6 h-6 text-brand-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 text-lg">Стратегия "Maximize Leads"</h4>
                                    <p className="text-gray-600 mt-1">На начальном этапе мы рекомендуем использовать эту стратегию. Google сам назначает оптимальные ставки за лид, чтобы вписаться в ваш бюджет и дать максимум заявок.</p>
                                </div>
                            </li>
                        </ul>
                    </div>

                </div>
            </div>
        </section>
    );
}

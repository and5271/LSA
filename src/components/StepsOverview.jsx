import React from 'react';

export default function StepsOverview() {
    return (
        <section className="py-24 bg-white relative">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <h2 className="text-3xl md:text-5xl font-display font-bold text-gray-900 mb-6 tracking-tight">
                        3 шага к получению бейджа
                    </h2>
                    <p className="text-lg text-gray-600 mt-4 leading-relaxed font-medium">
                        Процесс верификации занимает от 2 до 5 недель.
                        <br className="hidden md:block" /> Цель: Доказать Google, что ваш бизнес надежен, лицензирован и безопасен для клиентов.
                    </p>
                </div>

                {/* Steps Pipeline */}
                <div className="relative flex flex-col md:flex-row justify-between items-center md:items-start gap-12 md:gap-4 max-w-5xl mx-auto">
                    {/* Background Line (Desktop only) */}
                    <div className="hidden md:block absolute top-[120px] left-[10%] w-[80%] h-1 bg-gradient-to-r from-gray-200 via-brand-green to-gray-200 opacity-30 z-0"></div>

                    {/* Step 1 */}
                    <div className="relative z-10 flex flex-col items-center text-center max-w-[280px]">
                        <div className="w-32 h-32 md:w-48 md:h-48 mb-8 transition-transform hover:scale-105">
                            <img src="/step_1_docs.png?v=2" alt="Документы" className="w-full h-full object-contain filter drop-shadow-lg" onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/200/F4F7FC/1E5631?text=Docs" }} />
                        </div>
                        <div className="bg-white px-6 py-2 rounded-full border border-gray-200 shadow-sm mb-4 inline-flex items-center justify-center font-bold text-gray-800 text-sm">1 Шаг</div>
                        <h3 className="text-2xl font-bold font-display text-gray-900">Документы</h3>
                    </div>

                    {/* Arrow (Hidden on mobile) */}
                    <div className="hidden md:flex flex-col items-center justify-center mt-20 text-brand-green">
                        <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24"><path d="M4 12h12M12 4l8 8-8 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </div>

                    {/* Down Arrow (Mobile only) */}
                    <div className="md:hidden flex flex-col items-center justify-center text-brand-green">
                        <svg className="w-10 h-10 transform rotate-90" fill="currentColor" viewBox="0 0 24 24"><path d="M4 12h12M12 4l8 8-8 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </div>

                    {/* Step 2 */}
                    <div className="relative z-10 flex flex-col items-center text-center max-w-[280px]">
                        <div className="w-32 h-32 md:w-48 md:h-48 mb-8 transition-transform hover:scale-105">
                            <img src="/step_2_verification.png?v=2" alt="Проверка" className="w-full h-full object-contain filter drop-shadow-xl" onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/200/e6f4ea/1E5631?text=Verification" }} />
                        </div>
                        <div className="bg-white px-6 py-2 rounded-full border border-gray-200 shadow-sm mb-4 inline-flex items-center justify-center font-bold text-gray-800 text-sm">2 Шаг</div>
                        <h3 className="text-2xl font-bold font-display text-gray-900">Проверка</h3>
                    </div>

                    {/* Arrow (Hidden on mobile) */}
                    <div className="hidden md:flex flex-col items-center justify-center mt-20 text-brand-green">
                        <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24"><path d="M4 12h12M12 4l8 8-8 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </div>

                    {/* Down Arrow (Mobile only) */}
                    <div className="md:hidden flex flex-col items-center justify-center text-brand-green">
                        <svg className="w-10 h-10 transform rotate-90" fill="currentColor" viewBox="0 0 24 24"><path d="M4 12h12M12 4l8 8-8 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </div>

                    {/* Step 3 */}
                    <div className="relative z-10 flex flex-col items-center text-center max-w-[280px]">
                        <div className="w-32 h-32 md:w-48 md:h-48 mb-8 transition-transform hover:scale-105">
                            <img src="/step_3_launch.png?v=2" alt="Запуск" className="w-full h-full object-contain filter drop-shadow-2xl" onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/200/F4F7FC/1E5631?text=Launch" }} />
                        </div>
                        <div className="bg-white px-6 py-2 rounded-full border border-gray-200 shadow-sm mb-4 inline-flex items-center justify-center font-bold text-gray-800 text-sm">3 Шаг</div>
                        <h3 className="text-2xl font-bold font-display text-gray-900">Запуск</h3>
                    </div>
                </div>
            </div>
        </section>
    );
}

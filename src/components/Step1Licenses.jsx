import React from 'react';

export default function Step1Licenses() {
    return (
        <section className="py-24 bg-gray-50 border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="mb-16 text-center lg:text-left flex flex-col lg:flex-row lg:items-end justify-between gap-8">
                    <div>
                        <div className="inline-block px-4 py-1.5 rounded-full bg-brand-green/10 text-brand-green font-bold text-sm mb-4">Шаг 1</div>
                        <h2 className="text-3xl md:text-5xl font-display font-bold text-gray-900 tracking-tight">
                            Лицензии (Licenses)
                        </h2>
                    </div>
                    <p className="max-w-xl text-gray-600 font-medium">
                        Google строго проверяет легальность вашего бизнеса. Названия в документах должны совпадать.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    {/* Business License Card */}
                    <div className="bg-white rounded-3xl p-8 lg:p-10 shadow-sm border border-gray-200">
                        <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-8">
                            <svg className="w-8 h-8 text-google-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
                        </div>
                        <h3 className="text-2xl font-bold font-display text-gray-900 mb-4">Business License</h3>
                        <p className="text-gray-600 mb-6">Лицензия на уровне штата, подтверждающая право вашей компании заниматься бизнесом.</p>
                        <ul className="space-y-3">
                            <li className="flex items-center gap-3 text-sm text-gray-700 font-medium">
                                <svg className="w-5 h-5 text-brand-green" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                                Выдается секретарем штата (Secretary of State)
                            </li>
                            <li className="flex items-center gap-3 text-sm text-gray-700 font-medium">
                                <svg className="w-5 h-5 text-brand-green" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                                Обязательна для регистрации LLC или Corp
                            </li>
                        </ul>
                    </div>

                    {/* Owner License Card */}
                    <div className="bg-white rounded-3xl p-8 lg:p-10 shadow-sm border border-gray-200">
                        <div className="w-16 h-16 bg-green-50 rounded-2xl flex items-center justify-center mb-8">
                            <svg className="w-8 h-8 text-brand-green" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2"></path></svg>
                        </div>
                        <h3 className="text-2xl font-bold font-display text-gray-900 mb-4">Owner License</h3>
                        <p className="text-gray-600 mb-6">Профессиональная лицензия мастера (в некоторых штатах/городах требуется для Appliance Repair).</p>
                        <ul className="space-y-3">
                            <li className="flex items-center gap-3 text-sm text-gray-700 font-medium">
                                <svg className="w-5 h-5 text-brand-green" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                                Подтверждает квалификацию специалиста
                            </li>
                            <li className="flex items-center gap-3 text-sm text-gray-700 font-medium">
                                <svg className="w-5 h-5 text-brand-green" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                                Зависит от локальных законов штата
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-8 bg-yellow-50 border border-brand-gold/30 rounded-2xl p-6 flex flex-col md:flex-row items-center md:items-start gap-4">
                    <div className="w-10 h-10 bg-brand-gold/20 rounded-full flex items-center justify-center flex-shrink-0 text-brand-gold">
                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </div>
                    <p className="text-brand-gold font-medium text-sm md:text-base leading-relaxed">
                        <strong className="block text-brand-gold mb-1">Важный нюанс:</strong>
                        Google автоматически сверяет данные с государственными базами (Secretary of State). Любое несовпадение в названии (например, ООО "Ромашка" vs "Ромашка LLC") затормозит процесс на недели. Сначала приведите документы в порядок.
                    </p>
                </div>
            </div>
        </section>
    );
}

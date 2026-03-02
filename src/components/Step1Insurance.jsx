import React from 'react';

export default function Step1Insurance() {
    return (
        <section className="py-24 bg-white border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-16 items-center">

                    {/* Visual Side */}
                    <div className="relative order-2 lg:order-1">
                        <div className="absolute inset-0 bg-brand-green opacity-5 blur-3xl rounded-full"></div>
                        <div className="relative z-10 bg-white p-4 rounded-3xl shadow-xl border border-gray-100 transform -rotate-2 hover:rotate-0 transition-transform duration-500">
                            <img
                                src="/insurance_mockup.png"
                                alt="General Liability Insurance Certificate"
                                className="w-full h-auto rounded-2xl"
                                onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.src = "https://placehold.co/600x800/f8f9fa/1E5631?text=Insurance+Certificate+Mockup"
                                }}
                            />

                            {/* Floating checkmark badge */}
                            <div className="absolute -bottom-6 -right-6 bg-white p-3 rounded-full shadow-lg border border-gray-100">
                                <div className="w-16 h-16 bg-brand-green rounded-full flex items-center justify-center text-white">
                                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Text Content */}
                    <div className="order-1 lg:order-2">
                        <div className="inline-block px-4 py-1.5 rounded-full bg-brand-green/10 text-brand-green font-bold text-sm mb-4">Шаг 1</div>
                        <h2 className="text-3xl md:text-5xl font-display font-bold text-gray-900 tracking-tight mb-8">
                            Страховые требования (Insurance)
                        </h2>

                        <p className="text-lg text-gray-600 mb-8 font-medium">
                            Для работы в домах клиентов Google требует доказательств того, что в случае ущерба клиент финансово защищен.
                        </p>

                        <div className="space-y-6">
                            <div className="flex gap-4 p-5 bg-gray-50 rounded-2xl border border-gray-100 hover:border-brand-green/30 transition-colors">
                                <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center flex-shrink-0 text-brand-green">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
                                </div>
                                <div>
                                    <h4 className="font-bold font-display text-gray-900 mb-1">Тип страховки</h4>
                                    <p className="text-sm text-gray-600">Обязательно наличие <strong className="text-gray-900">General Liability Insurance</strong> (Страхование общей гражданской ответственности).</p>
                                </div>
                            </div>

                            <div className="flex gap-4 p-5 bg-gray-50 rounded-2xl border border-gray-100 hover:border-brand-green/30 transition-colors">
                                <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center flex-shrink-0 text-brand-gold">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
                                </div>
                                <div>
                                    <h4 className="font-bold font-display text-gray-900 mb-1">Совпадение имени</h4>
                                    <p className="text-sm text-gray-600">Имя в полисе (Insured Name) должно <strong className="text-gray-900">буква в букву</strong> совпадать с названием компании в документах штата.</p>
                                </div>
                            </div>

                            <div className="flex gap-4 p-5 bg-gray-50 rounded-2xl border border-gray-100 hover:border-brand-green/30 transition-colors">
                                <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center flex-shrink-0 text-google-blue">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                </div>
                                <div>
                                    <h4 className="font-bold font-display text-gray-900 mb-1">Лимиты (Coverage Limits)</h4>
                                    <p className="text-sm text-gray-600">Обычно требуется покрытие от <strong className="text-gray-900">$250,000</strong> на каждый страховой случай.</p>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}

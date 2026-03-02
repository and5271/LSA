import React from 'react';

export default function Step2Background() {
    return (
        <section className="py-24 bg-gray-900 border-b border-gray-800 text-white relative overflow-hidden">

            {/* Background patterns */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute -top-[20%] -right-[10%] w-[50%] h-[50%] bg-brand-green rounded-full blur-[120px]"></div>
            </div>

            <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">

                <div className="text-center mb-16">
                    <div className="inline-block px-4 py-1.5 rounded-full bg-brand-green/20 text-green-300 font-bold text-sm mb-4 border border-brand-green/30">Шаг 2</div>
                    <h2 className="text-3xl md:text-5xl font-display font-bold text-white tracking-tight mb-4">
                        Background Check <span className="text-gray-400 text-2xl md:text-4xl">(Проверка биографии)</span>
                    </h2>
                </div>

                <div className="grid lg:grid-cols-2 gap-16 items-center">

                    {/* Visual Shield */}
                    <div className="flex justify-center flex-col items-center">
                        <div className="relative w-full max-h-[500px] flex items-center justify-center">
                            <div className="absolute inset-0 bg-brand-gold blur-[100px] opacity-20 rounded-full"></div>
                            <img
                                src="/shield_mockup.png"
                                alt="Security Background Check Shield"
                                className="w-full h-full max-h-[500px] object-cover rounded-2xl relative z-10 drop-shadow-2xl"
                                onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.src = "https://placehold.co/400x450/111827/D4AF37?text=Security+Shield"
                                }}
                            />
                        </div>

                        {/* Partner Logos Fake */}
                        <div className="flex justify-center items-center gap-8 mt-12 bg-gray-800/50 backdrop-blur-sm px-8 py-4 rounded-2xl border border-gray-700">
                            <div className="text-xl font-bold font-display text-gray-300">Pinkerton®</div>
                            <div className="w-px h-8 bg-gray-600"></div>
                            <div className="text-xl font-bold font-display text-gray-300 italic flex items-center gap-2">
                                <svg className="w-6 h-6 text-blue-400" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z" /></svg>
                                Evident
                            </div>
                        </div>
                    </div>

                    {/* Checklist Content */}
                    <div className="space-y-6">

                        <div className="bg-gray-800/80 p-6 rounded-2xl border border-gray-700 hover:border-gray-500 transition-colors">
                            <h4 className="text-brand-gold font-bold text-sm uppercase tracking-wider mb-2">Что требуется</h4>
                            <p className="text-xl text-gray-100">Номер социального страхования <strong className="text-white">(SSN)</strong> владельца бизнеса.</p>
                        </div>

                        <div className="bg-gray-800/80 p-6 rounded-2xl border border-gray-700 hover:border-gray-500 transition-colors">
                            <h4 className="text-blue-400 font-bold text-sm uppercase tracking-wider mb-2">Кто проверяет</h4>
                            <p className="text-xl text-gray-100">Авторизованные сторонние партнеры Google: <strong className="text-white">Pinkerton</strong> или <strong className="text-white">Evident</strong>.</p>
                        </div>

                        <div className="bg-gray-800/80 p-6 rounded-2xl border border-gray-700 hover:border-gray-500 transition-colors">
                            <h4 className="text-red-400 font-bold text-sm uppercase tracking-wider mb-2">Что именно ищут</h4>
                            <ul className="text-lg text-gray-200 space-y-2 mt-2">
                                <li className="flex items-center gap-3">
                                    <div className="w-2 h-2 rounded-full bg-red-400"></div> Криминальная история (Criminal history)
                                </li>
                                <li className="flex items-center gap-3">
                                    <div className="w-2 h-2 rounded-full bg-red-400"></div> Серьезные гражданские иски (Civil litigation)
                                </li>
                            </ul>
                        </div>

                        <div className="bg-brand-green/10 p-6 rounded-2xl border border-brand-green/30 mt-6 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-16 h-16 bg-brand-green/20 rounded-bl-[100px]"></div>
                            <div className="flex items-start gap-4 text-green-100 text-sm/relaxed relative z-10 w-full">
                                <div className="text-brand-green flex-shrink-0 mt-0.5"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg></div>
                                <span><strong className="text-white">Нюанс для Appliance Repair:</strong> Так как работа ведется внутри домов клиентов (внутри частной собственности), проверку биографии могут потребовать не только для владельца компании, но и для каждого выездного сотрудника (fieldworkers).</span>
                            </div>
                        </div>

                    </div>

                </div>
            </div>
        </section>
    );
}

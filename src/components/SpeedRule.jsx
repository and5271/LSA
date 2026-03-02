import React from 'react';

export default function SpeedRule() {
    return (
        <section className="py-24 bg-white border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-16 items-center">

                    {/* Visual Phone Image */}
                    <div className="relative order-2 lg:order-1 flex justify-center perspective-1000 h-full min-h-[500px]">
                        <div className="absolute inset-0 bg-red-500 opacity-5 blur-[100px] rounded-full"></div>
                        <img
                            src="/phone_ringing_real.png?v=3"
                            alt="Incoming Call from Google"
                            className="w-full h-full object-cover relative z-10 drop-shadow-2xl rounded-[2.5rem] transform hover:scale-105 transition-transform duration-500"
                        />
                    </div>

                    {/* Text Content */}
                    <div className="order-1 lg:order-2">
                        <div className="inline-block px-4 py-1.5 rounded-full bg-red-50 text-red-600 font-bold text-sm mb-4 border border-red-100">Важнейший фактор</div>
                        <h2 className="text-3xl md:text-5xl font-display font-bold text-gray-900 tracking-tight mb-8">
                            Золотое правило: <br /> <span className="text-red-500">Скорость решает всё</span>
                        </h2>

                        <ul className="space-y-6">
                            <li className="flex gap-4 p-5 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 text-brand-green">
                                    <span className="font-bold text-lg">1</span>
                                </div>
                                <div>
                                    <p className="font-bold text-gray-900 text-lg">Звонки — немедленно</p>
                                    <p className="text-gray-600 mt-1">Отвечайте на звонки (в идеале — за 1-2 гудка).</p>
                                </div>
                            </li>

                            <li className="flex gap-4 p-5 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 text-google-blue">
                                    <span className="font-bold text-lg">2</span>
                                </div>
                                <div>
                                    <p className="font-bold text-gray-900 text-lg">Сообщения — за минуты</p>
                                    <p className="text-gray-600 mt-1">Отвечайте на сообщения в течение минут, а не часов.</p>
                                </div>
                            </li>
                        </ul>

                        <div className="mt-8 bg-red-50 border-l-4 border-red-500 rounded-r-2xl p-6 relative overflow-hidden">
                            <div className="absolute right-0 top-0 opacity-10">
                                <svg className="w-32 h-32 text-red-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd"></path></svg>
                            </div>
                            <div className="relative z-10">
                                <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded uppercase tracking-wider mb-2 inline-block">Совет</span>
                                <p className="text-red-900 font-medium leading-relaxed">
                                    Если вы не можете отвечать (выходные, ночь, нет мастеров), <strong className="font-bold">выключите рекламу в настройках</strong> (Pause). Пропущенные звонки критически убивают ваш рейтинг и показы.
                                </p>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}

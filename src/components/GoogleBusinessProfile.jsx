import React from 'react';

export default function GoogleBusinessProfile() {
    return (
        <section className="py-24 bg-gray-50 border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">

                <div className="flex flex-col lg:flex-row gap-16 items-center bg-white p-8 lg:p-12 rounded-[3rem] shadow-xl border border-gray-200">

                    {/* Visual Icon/Abstract graphic */}
                    <div className="w-full lg:w-5/12 relative flex justify-center items-center">
                        <div className="absolute inset-0 bg-gradient-to-tr from-google-blue/20 to-brand-green/20 rounded-full blur-[80px]"></div>

                        <div className="relative flex items-center justify-center shrink-0 w-[280px] h-[280px]">
                            {/* Map Pin */}
                            <div className="absolute z-20 top-4 left-4 w-24 h-32 bg-gradient-to-b from-blue-400 to-google-blue rounded-t-[50px] rounded-b-[50px] rounded-bl-[50px] flex items-center justify-center shadow-lg transform -translate-x-12 -translate-y-12">
                                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-inner">
                                    <svg className="w-6 h-6 text-google-blue" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                                </div>
                            </div>

                            {/* Connection Line */}
                            <div className="absolute z-10 w-full h-8 bg-gradient-to-r from-blue-300 to-green-300 rounded-full shadow-[0_0_15px_rgba(59,130,246,0.5)] transform -rotate-12"></div>
                            <div className="absolute z-10 w-full h-8 bg-gradient-to-r from-blue-300 to-green-300 rounded-full blur-md transform -rotate-12 opacity-50"></div>

                            {/* Shield */}
                            <div className="absolute z-20 bottom-4 right-4 w-24 h-28 bg-gradient-to-b from-green-400 to-brand-green rounded-b-[40px] flex items-center justify-center shadow-xl transform translate-x-12 translate-y-12 border-4 border-yellow-200">
                                <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M5 13l4 4L19 7"></path></svg>
                            </div>
                        </div>
                    </div>

                    {/* Text Content */}
                    <div className="w-full lg:w-7/12">
                        <div className="inline-block px-4 py-1.5 rounded-full bg-blue-50 text-google-blue font-bold text-sm mb-4 border border-blue-100">Фундамент</div>
                        <h2 className="text-3xl md:text-5xl font-display font-bold text-gray-900 tracking-tight mb-6">
                            Google Business Profile (GBP)
                        </h2>

                        <div className="space-y-6">
                            <p className="text-lg text-gray-700">
                                С ноября 2024 года <strong className="text-gray-900">полная верификация GBP обязательна</strong> для запуска Local Services Ads. Ваш GBP — это база, из которой LSA берет информацию и отзывы.
                            </p>

                            <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100/50">
                                <h4 className="text-google-blue font-bold uppercase text-sm tracking-wider mb-2">Главное правило синхронизации: NAP</h4>
                                <p className="text-gray-800 font-medium">
                                    Убедитесь, что аббревиатура <strong className="text-google-blue font-black">NAP</strong> идентична в обоих сервисах:
                                </p>
                                <ul className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
                                    <li className="bg-white p-3 rounded-xl shadow-sm border border-blue-100 text-center">
                                        <span className="block text-2xl mb-1">📝</span>
                                        <strong className="text-gray-900">N</strong>ame <br /><span className="text-xs text-gray-500">(Название)</span>
                                    </li>
                                    <li className="bg-white p-3 rounded-xl shadow-sm border border-blue-100 text-center">
                                        <span className="block text-2xl mb-1">📍</span>
                                        <strong className="text-gray-900">A</strong>ddress <br /><span className="text-xs text-gray-500">(Адрес)</span>
                                    </li>
                                    <li className="bg-white p-3 rounded-xl shadow-sm border border-blue-100 text-center">
                                        <span className="block text-2xl mb-1">📞</span>
                                        <strong className="text-gray-900">P</strong>hone <br /><span className="text-xs text-gray-500">(Телефон)</span>
                                    </li>
                                </ul>
                                <p className="text-sm text-gray-500 mt-4 leading-relaxed">
                                    * Любые несовпадения адреса или номера телефона могут привести к отклонению заявки или блокировке аккаунта.
                                </p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}

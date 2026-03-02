import React from 'react';

export default function LeadStatuses() {
    return (
        <section className="py-24 bg-white border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">

                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-5xl font-display font-bold text-gray-900 mb-6 tracking-tight">
                        Обучайте алгоритм: <span className="text-brand-green">Статусы лидов</span>
                    </h2>
                    <p className="text-lg text-gray-600 font-medium">
                        Вы обязаны обновлять статус каждого лида. Google анализирует закрытые сделки за последние 60 дней.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-12 items-center">

                    {/* List Content */}
                    <div className="space-y-6 order-2 lg:order-1">
                        <div className="p-6 bg-white rounded-2xl border border-gray-200 shadow-sm hover:border-brand-green/30 hover:shadow-md transition-all">
                            <div className="flex items-center gap-4 mb-3">
                                <div className="bg-green-100 text-brand-green px-4 py-1.5 rounded-lg font-bold flex items-center gap-2">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                                    Mark as Booked
                                </div>
                            </div>
                            <p className="text-gray-600">
                                Сигнал для Google присылать больше таких клиентов. Чем больше вы закрываете сделок, тем выше ваш рейтинг и тем чаще вас показывают.
                            </p>
                        </div>

                        <div className="p-6 bg-white rounded-2xl border border-gray-200 shadow-sm hover:border-gray-400 hover:shadow-md transition-all">
                            <div className="flex items-center gap-4 mb-3">
                                <div className="bg-gray-100 text-gray-700 px-4 py-1.5 rounded-lg font-bold flex items-center gap-2">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                                    Archive
                                </div>
                            </div>
                            <p className="text-gray-600">
                                Сигнал, что лид не подошел (вне зоны обслуживания, клиент передумал). Помогает алгоритму понять, какие запросы вам не нужны.
                            </p>
                        </div>
                    </div>

                    {/* Visual Dashboard Mockup */}
                    <div className="order-1 lg:order-2 relative bg-gray-100 p-4 md:p-8 rounded-[2rem] border border-gray-200 shadow-inner">
                        {/* Tablet Frame */}
                        <div className="bg-white pointer-events-none select-none rounded-[1rem] shadow-2xl overflow-hidden border border-gray-200 flex flex-col relative z-10 w-full h-[400px] transform hover:-translate-y-2 transition-transform duration-500">

                            {/* Fake Header */}
                            <div className="border-b border-gray-100 px-6 py-4 flex justify-between items-center bg-gray-50/50">
                                <div className="font-bold text-gray-800 flex items-center gap-2">
                                    <div className="w-4 h-4 bg-brand-green rounded-sm"></div>
                                    LSA Leads
                                </div>
                                <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
                            </div>

                            {/* Fake Body */}
                            <div className="p-6 flex-1 flex flex-col gap-4 relative">
                                {/* Search Bar */}
                                <div className="w-full h-10 bg-gray-100 rounded-lg max-w-[200px] mb-4"></div>

                                {/* List Items */}
                                <div className="w-full h-16 bg-gray-50 rounded-xl border border-gray-100 flex items-center px-4">
                                    <div className="w-10 h-10 bg-gray-200 rounded-full mr-4"></div>
                                    <div className="w-32 h-4 bg-gray-200 rounded"></div>
                                </div>

                                {/* Active Interacting Item */}
                                <div className="w-full h-20 bg-white rounded-xl border-2 border-brand-green/30 shadow-lg flex items-center justify-between px-4 relative z-20 transform scale-[1.02]">
                                    <div className="flex items-center">
                                        <div className="w-10 h-10 bg-blue-100 rounded-full mr-4"></div>
                                        <div>
                                            <div className="w-32 h-4 bg-gray-800 rounded mb-2"></div>
                                            <div className="w-20 h-3 bg-gray-300 rounded"></div>
                                        </div>
                                    </div>

                                    {/* Fake Action Menu Popup */}
                                    <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2">
                                        <div className="bg-brand-green text-white px-3 py-1.5 rounded-md text-xs font-bold shadow-md cursor-pointer hover:bg-green-700 flex items-center gap-1">
                                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                                            Mark as Booked
                                        </div>
                                        <div className="bg-gray-100 text-gray-600 px-3 py-1.5 rounded-md text-xs font-bold cursor-pointer hover:bg-gray-200">
                                            Archive
                                        </div>
                                    </div>

                                    {/* Cursor Mockup */}
                                    <img src="https://cdn-icons-png.flaticon.com/512/552/552423.png" className="w-6 h-6 absolute right-10 top-10 pointer-events-none drop-shadow-md z-30" alt="Cursor" />
                                </div>

                                <div className="w-full h-16 bg-gray-50 rounded-xl border border-gray-100 flex items-center px-4">
                                    <div className="w-10 h-10 bg-gray-200 rounded-full mr-4"></div>
                                    <div className="w-24 h-4 bg-gray-200 rounded"></div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}

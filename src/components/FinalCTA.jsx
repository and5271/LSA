import React from 'react';

export default function FinalCTA({ onOpenModal }) {
    return (
        <section className="py-24 bg-gray-50 border-b border-gray-100 relative overflow-hidden">
            {/* Abstract shapes */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-green/5 rounded-l-[100px] hidden lg:block"></div>

            <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 text-center">

                <h2 className="text-3xl md:text-5xl lg:text-6xl font-display font-bold text-gray-900 mb-6 tracking-tight">
                    Доверие клиентов = <span className="text-brand-green">Рост прибыли</span>
                </h2>
                <p className="text-xl text-gray-600 font-medium max-w-3xl mx-auto mb-16">
                    Процесс верификации сложен, но результат того стоит. <br className="hidden md:block" />
                    Получите <strong className="text-gray-900">'Зеленую галочку'</strong> и начните получать звонки уже сегодня.
                </p>

                {/* Huge Image Graphic Container */}
                <div className="relative max-w-5xl mx-auto rounded-3xl overflow-hidden shadow-2xl border border-gray-200 group">
                    <div className="absolute inset-0 bg-gray-900/10 group-hover:bg-transparent transition-colors duration-500 z-10 pointer-events-none"></div>

                    <img
                        src="/handshake_slavic.png"
                        alt="Appliance Repair Technician shaking hands with customer"
                        className="w-full h-auto object-cover max-h-[500px] sm:max-h-[600px] transform group-hover:scale-105 transition-transform duration-700"
                        onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=2000&auto=format&fit=crop"
                        }}
                    />

                    {/* Google Verified Badge Overlay */}
                    <div className="absolute bottom-6 right-6 md:bottom-12 md:right-12 bg-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-4 z-20 border border-gray-100 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                        <div className="w-12 h-12 bg-brand-green rounded-full flex items-center justify-center text-white shadow-inner">
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                        </div>
                        <div className="text-left hidden sm:block">
                            <div className="text-gray-500 text-xs font-bold uppercase tracking-wider">Google</div>
                            <div className="text-gray-900 font-bold text-xl leading-none">Verified</div>
                        </div>
                    </div>
                </div>

                {/* Giant Action Button */}
                <div className="mt-16 flex justify-center">
                    <button
                        onClick={onOpenModal}
                        className="group relative bg-brand-green text-white font-bold text-xl md:text-2xl px-12 py-6 rounded-2xl shadow-xl hover:shadow-2xl hover:bg-[#154225] transition-all transform hover:-translate-y-1 overflow-hidden"
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-[150%] group-hover:animate-shimmer z-0"></div>
                        <span className="relative z-10 flex items-center gap-4">
                            Оставьте заявку на подключение
                            <svg className="w-8 h-8 transform group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                        </span>
                    </button>
                </div>

            </div>
        </section>
    );
}

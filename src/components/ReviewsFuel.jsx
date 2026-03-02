import React from 'react';

export default function ReviewsFuel() {
    return (
        <section className="py-24 bg-brand-green relative overflow-hidden text-white">
            {/* Background elements */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-gold rounded-full transform translate-x-1/3 translate-y-1/3 blur-3xl"></div>
            </div>

            <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
                <div className="text-center max-w-4xl mx-auto">
                    <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-12 tracking-tight">
                        Отзывы — <span className="text-brand-gold">топливо для вашей рекламы</span>
                    </h2>

                    {/* 5 Stars Illustration */}
                    <div className="flex justify-center gap-2 md:gap-6 mb-16">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <div key={star} className="relative transform transition-transform hover:scale-110 duration-300">
                                {/* Glow effect */}
                                <div className="absolute inset-0 bg-yellow-400 blur-xl opacity-30 rounded-full"></div>
                                <svg className={`w-12 h-12 md:w-24 md:h-24 ${star === 5 ? 'text-brand-gold' : 'text-yellow-400'} drop-shadow-2xl relative z-10`} fill="currentColor" viewBox="0 0 20 20">
                                    {star === 5 ? (
                                        // Half-filled or slightly grayed logic can go here. For now, solid.
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    ) : (
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    )}
                                </svg>
                            </div>
                        ))}
                    </div>

                    <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 lg:p-12 text-left">
                        <ul className="space-y-6">
                            <li className="flex items-start gap-4">
                                <div className="w-8 h-8 rounded-full bg-red-500/20 text-red-300 flex items-center justify-center flex-shrink-0 mt-0.5 border border-red-500/30">
                                    <span className="font-bold">!</span>
                                </div>
                                <p className="text-xl text-green-50"><strong className="text-white">Рейтинг ниже 3.0</strong> может привести к автоматическому отключению рекламы.</p>
                            </li>
                            <li className="flex items-start gap-4">
                                <div className="w-8 h-8 rounded-full bg-green-500/20 text-green-300 flex items-center justify-center flex-shrink-0 mt-0.5 border border-green-500/30">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                </div>
                                <p className="text-xl text-green-50">LSA автоматически подтягивает отзывы из вашего <strong className="text-white">Google Business Profile</strong>.</p>
                            </li>
                            <li className="flex items-start gap-4">
                                <div className="w-8 h-8 rounded-full bg-blue-500/20 text-blue-300 flex items-center justify-center flex-shrink-0 mt-0.5 border border-blue-500/30">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"></path></svg>
                                </div>
                                <p className="text-xl text-green-50"><strong className="text-brand-gold">Pro-Tip:</strong> Просите клиента оставить отзыв сразу после успешного ремонта техники. Можно использовать QR-код с прямой ссылкой.</p>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}

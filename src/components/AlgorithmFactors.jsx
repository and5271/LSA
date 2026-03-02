import React from 'react';

export default function AlgorithmFactors() {
    return (
        <section className="py-24 bg-gray-50 border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <h2 className="text-3xl md:text-5xl font-display font-bold text-gray-900 mb-6 tracking-tight">
                        Как Google выбирает победителей
                    </h2>
                    <p className="text-xl text-gray-600 font-medium">
                        Алгоритм отдает приоритет тем, кто <strong className="text-brand-green">быстрее всех отвечает на звонки</strong>.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 items-end max-w-5xl mx-auto">

                    {/* Factor 1: Proximity */}
                    <div className="flex flex-col items-center text-center">
                        {/* Cylinder visualization */}
                        <div className="w-32 h-40 relative flex flex-col justify-end p-2 mb-6">
                            <img src="/factor_proximity.png?v=2" alt="Proximity factor" className="w-full h-full object-contain filter drop-shadow-md" onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/150/e0f2fe/4285F4?text=Location" }} />
                        </div>
                        <h3 className="text-xl font-bold font-display text-gray-900 mb-2">1. Proximity</h3>
                        <p className="text-gray-500 font-medium">(Близость к клиенту)</p>
                    </div>

                    {/* Factor 2: Reviews */}
                    <div className="flex flex-col items-center text-center">
                        <div className="w-32 h-56 relative flex flex-col justify-end p-2 mb-6">
                            <img src="/factor_reviews.png?v=2" alt="Reviews factor" className="w-full h-full object-contain filter drop-shadow-md" onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/150/fef3c7/FABB05?text=Reviews" }} />
                        </div>
                        <h3 className="text-xl font-bold font-display text-gray-900 mb-2">2. Reviews</h3>
                        <p className="text-gray-500 font-medium">(Отзывы и рейтинг)</p>
                    </div>

                    {/* Factor 3: Responsiveness (The Winner) */}
                    <div className="flex flex-col items-center text-center">
                        <div className="w-48 h-72 relative flex flex-col justify-end p-2 mb-6 transition-transform hover:scale-105">
                            <img src="/factor_responsiveness.png?v=2" alt="Responsiveness factor" className="w-full h-full object-contain filter drop-shadow-2xl" onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/200/e6f4ea/1E5631?text=Response" }} />
                        </div>
                        <h3 className="text-2xl font-bold font-display text-brand-green mb-2">3. Responsiveness</h3>
                        <p className="text-brand-green/80 font-bold">(Отзывчивость)</p>
                    </div>

                </div>
            </div>
        </section>
    );
}

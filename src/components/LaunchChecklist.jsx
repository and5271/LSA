import React from 'react';

export default function LaunchChecklist() {
    const steps = [
        { title: "Подготовить скан страховки", desc: "General Liability" },
        { title: "Подготовить лицензию штата", desc: "" },
        { title: "Подготовить SSN владельца", desc: "Для Background Check от Pinkerton/Evident" },
        { title: "Синхронизировать данные", desc: "Убедиться, что NAP в Google Business Profile и LSA одинаковы" },
        { title: "Скачать приложение", desc: "Приложение Google Local Services Ads на телефон для быстрого ответа" }
    ];

    return (
        <section className="py-24 bg-gray-50 border-b border-gray-100 relative overflow-hidden">
            {/* Background Graphic */}
            <div className="absolute -left-[20%] top-1/2 -translate-y-1/2 w-[60%] h-[120%] bg-brand-green opacity-5 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="max-w-4xl mx-auto px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-display font-bold text-brand-green tracking-tight mb-4">
                        Ваш план запуска (Checklist)
                    </h2>
                    <p className="text-xl text-gray-600">Соберите эти данные до начала регистрации, чтобы запустить процесс за 1 день.</p>
                </div>

                <div className="bg-white rounded-[2rem] shadow-xl border border-gray-200 p-8 md:p-12 transform rotate-1 hover:rotate-0 transition-transform duration-500">

                    {/* Clipboard Header concept */}
                    <div className="flex justify-center mb-10 -mt-16">
                        <div className="bg-gray-200 px-6 py-2 rounded-b-xl border-x border-b border-gray-300 shadow-inner flex items-center justify-center">
                            <div className="w-16 h-3 bg-gray-300 rounded-full"></div>
                        </div>
                    </div>

                    <div className="space-y-4">
                        {steps.map((step, index) => (
                            <label key={index} className="flex gap-4 p-4 rounded-xl hover:bg-green-50/50 cursor-pointer group transition-colors border border-transparent hover:border-green-100">
                                <div className="relative mt-1">
                                    <input type="checkbox" className="peer sr-only" />
                                    <div className="w-7 h-7 border-2 border-gray-300 rounded transition-colors group-hover:border-brand-green peer-checked:bg-brand-green peer-checked:border-brand-green flex items-center justify-center">
                                        {/* SVG checkmark visible only when checked (via CSS custom classes if we wanted, but we'll fake it static for design) */}
                                        <svg className="w-4 h-4 text-white opacity-0 peer-checked:opacity-100" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                                    </div>
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold text-gray-900 group-hover:text-brand-green transition-colors">
                                        {index + 1}. {step.title}
                                    </h4>
                                    {step.desc && <p className="text-gray-500 text-sm mt-1">{step.desc}</p>}
                                </div>
                            </label>
                        ))}
                    </div>

                    {/* Decorative Pen Mockup */}
                    <div className="absolute right-[-40px] bottom-[20%] w-[120px] h-6 bg-gradient-to-r from-brand-green to-[#154225] rounded-full shadow-2xl transform -rotate-45 hidden md:block">
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 w-4 h-4 bg-yellow-400 rounded-full rounded-r-none rotate-45"></div>
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full border-r-2 border-white/20"></div>
                    </div>
                </div>

            </div>
        </section>
    );
}

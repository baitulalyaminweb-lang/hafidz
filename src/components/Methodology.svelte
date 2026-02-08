<section id="metode" class="py-24 bg-white relative overflow-hidden">
    <div
        class="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-emerald-50 rounded-full -z-10 blur-3xl opacity-50"
    ></div>

    <div class="container mx-auto px-6">
        <div class="text-center max-w-3xl mx-auto mb-20">
            <h2
                class="text-accent font-bold uppercase tracking-widest text-sm mb-4"
            >
                Metodologi Pengajaran
            </h2>
            <h3 class="text-4xl lg:text-5xl font-bold text-primary mb-6">
                Cara Kami Mencetak Hafidz Berkualitas
            </h3>
            <p class="text-slate-500">
                Kurikulum kami mengintegrasikan metode klasik dengan efisiensi
                waktu modern untuk hasil hafalan yang mutqin.
            </p>
        </div>

        <div
            class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative"
        >
            <div
                class="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-linear-to-r from-emerald-100 via-accent/30 to-emerald-100 -translate-y-1/2 -z-10"
            ></div>

            {#each [{ step: "01", title: "Talaqqi Musyafahah", desc: "Pertemuan tatap muka (face to face) antara ustadz dan santri untuk memastikan makhraj dan tajwid yang sempurna.", color: "bg-emerald-50 text-emerald-600" }, { step: "02", title: "Metode Tikrar", desc: "Teknik pengulangan (repetisi) visual dan auditori untuk menanamkan hafalan jauh ke dalam memori jangka panjang.", color: "bg-primary text-accent" }, { step: "03", title: "Evaluasi Mutu", desc: "Ujian berkala di hadapan tim penguji luar untuk menjaga standar kualitas (Itqan) yang objektif.", color: "bg-accent text-primary" }, { step: "04", title: "Tasmi' Akbar", desc: "Wisuda kelulusan setiap juz di mana santri melantunkan hafalannya secara publik dalam satu majelis.", color: "bg-slate-900 text-white" }] as item}
                <div class="group relative">
                    <div
                        class="w-full h-full bg-white rounded-[2.5rem] p-10 shadow-sm border border-slate-100 hover:shadow-2xl transition-all duration-500 hover:-translate-y-4"
                    >
                        <div
                            class="w-16 h-16 {item.color} rounded-2xl flex items-center justify-center font-black text-2xl mb-8 shadow-lg group-hover:scale-110 transition-transform"
                        >
                            {item.step}
                        </div>
                        <h4 class="text-xl font-bold text-primary mb-4">
                            {item.title}
                        </h4>
                        <p class="text-slate-500 text-sm leading-relaxed">
                            {item.desc}
                        </p>
                    </div>
                </div>
            {/each}
        </div>

        <div
            class="mt-20 bg-linear-to-br from-primary to-emerald-900 rounded-[3rem] p-12 lg:p-20 text-white text-center relative overflow-hidden shadow-2xl"
        >
            <div
                class="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"
            ></div>
            <div class="relative z-10 max-w-2xl mx-auto">
                <h4 class="text-2xl lg:text-3xl font-bold mb-6 italic">
                    "Sebaik-baik kalian adalah orang yang mempelajari Al-Qur’an
                    dan mengajarkannya."
                </h4>
                <p class="text-emerald-100 opacity-80 mb-8">(HR. Bukhari)</p>
                <div class="flex flex-wrap justify-center gap-4">
                    <div
                        class="px-6 py-3 bg-white/10 rounded-full border border-white/20 text-sm font-semibold"
                    >
                        1 Ustadz : 10 Santri
                    </div>
                    <div
                        class="px-6 py-3 bg-white/10 rounded-full border border-white/20 text-sm font-semibold"
                    >
                        Kurikulum Tematik
                    </div>
                    <div
                        class="px-6 py-3 bg-white/10 rounded-full border border-white/20 text-sm font-semibold"
                    >
                        Laporan Realtime via App
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

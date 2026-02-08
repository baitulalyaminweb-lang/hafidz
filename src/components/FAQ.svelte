<script>
    const faqs = [
        {
            q: "Siapa saja yang bisa mendaftar?",
            a: "Saat ini program Baitul Qur’an Al-Yamin dikhususkan untuk putra (Ikhwan) dengan kategori usia sekolah menengah (SMP/SMA).",
        },
        {
            q: "Bagaimana sistem beasiswanya?",
            a: "Tersedia beasiswa penuh (gratis 100%) untuk santri yang memenuhi syarat kualifikasi, hafalan, dan kesungguhan dalam menuntut ilmu.",
        },
        {
            q: "Di mana lokasi Baitul Qur’an Al-Yamin?",
            a: "Kami berlokasi di Jl. KH Azhari Lorong Agung II, Seberang Ulu II, Palembang, Sumatera Selatan.",
        },
        {
            q: "Apakah ada program untuk non-mukim?",
            a: "Ya, kami menyediakan pilihan sistem Mukim (tinggal di asrama) dan Non-Mukim untuk memfasilitasi santri di sekitar wilayah Palembang.",
        },
    ];
</script>

<section id="faq" class="py-24 bg-slate-50">
    <div class="container mx-auto px-6">
        <div class="text-center max-w-2xl mx-auto mb-16">
            <h2
                class="text-accent font-bold uppercase tracking-widest text-sm mb-4"
            >
                Pertanyaan Umum
            </h2>
            <h3 class="text-4xl font-bold text-primary mb-4">
                Informasi Pendaftaran
            </h3>
        </div>

        <div class="max-w-4xl mx-auto space-y-4">
            {#each faqs as faq}
                <div
                    class="bg-white rounded-[2rem] p-8 border border-slate-200 shadow-sm hover:border-accent transition-all"
                >
                    <h4
                        class="text-lg font-bold text-primary mb-3 flex items-center gap-4"
                    >
                        <span
                            class="w-8 h-8 rounded-full bg-emerald-50 text-secondary flex items-center justify-center text-sm"
                            >?</span
                        >
                        {faq.q}
                    </h4>
                    <p class="text-slate-500 text-sm leading-relaxed pl-12">
                        {faq.a}
                    </p>
                </div>
            {/each}
        </div>
    </div>
</section>

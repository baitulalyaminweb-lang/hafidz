<script>
    const facilities = [
        {
            title: "Asrama Mukim",
            desc: "Fasilitas asrama yang nyaman khusus untuk santri putra (Ikhwan).",
            icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6",
        },
        {
            title: "Ruang Halaqah",
            desc: "Tempat menghafal Al-Qur'an yang tenang dan kondusif.",
            icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4",
        },
        {
            title: "Majelis Kajian",
            desc: "Ruang khusus untuk pendalaman kitab Turats dan penguatan akidah.",
            icon: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5S19.832 5.477 21 6.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253",
        },
        {
            title: "Sarana Olahraga",
            desc: "Lapangan olahraga untuk menjaga kebugaran fisik santri.",
            icon: "M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
        },
    ];
</script>

<section id="fasilitas" class="py-24 bg-slate-50 relative overflow-hidden">
    <div class="container mx-auto px-6">
        <div class="text-center max-w-2xl mx-auto mb-16">
            <h2
                class="text-accent font-bold uppercase tracking-widest text-sm mb-4"
            >
                Lingkungan Belajar
            </h2>
            <h3 class="text-4xl font-bold text-primary mb-6">
                Fasilitas Baitul Qur’an Al-Yamin
            </h3>
            <p class="text-slate-600">
                Kami menyediakan fasilitas yang memadai untuk mendukung
                kenyamanan dan fokus santri dalam menghafal Al-Qur'an dan
                menuntut ilmu.
            </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {#each facilities as facility}
                <div
                    class="bg-emerald-50 p-8 rounded-3xl border border-emerald-100"
                >
                    <div
                        class="w-14 h-14 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600 mb-6 shadow-sm"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            class="h-7 w-7"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                stroke-width="1.5"
                                d={facility.icon}
                            />
                        </svg>
                    </div>
                    <h4 class="text-xl font-bold text-primary mb-3">
                        {facility.title}
                    </h4>
                    <p
                        class="text-slate-600 text-sm leading-relaxed font-medium"
                    >
                        {facility.desc}
                    </p>
                </div>
            {/each}
        </div>
    </div>
</section>

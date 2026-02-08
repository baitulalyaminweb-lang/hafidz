<script>
    import { fade } from "svelte/transition";

    const activities = [
        {
            category: "Seni & Akhlak",
            description:
                "Penguatan adab dan karakter Qur'ani melalui seni Hadroh dan kajian kitab klasik.",
            items: [
                "Seni Hadroh",
                "Kajian Kitab Turats",
                "Pembinaan Adab",
                "Tahsin Qira'at",
            ],
            color: "bg-primary text-white",
            iconBg: "bg-white/20",
            textColor: "text-emerald-100",
        },
        {
            category: "Sunnah Sports",
            description:
                "Menghidupkan sunnah melalui olahraga fisik yang dianjurkan Rasulullah SAW.",
            items: ["Memanah", "Renang", "Futsal"],
            color: "bg-emerald-50 text-slate-800",
            iconBg: "bg-primary text-white",
            textColor: "text-slate-500",
        },
        {
            category: "Leadership & Life Skills",
            description:
                "Membekali santri dengan keterampilan kepemimpinan dan kemandirian hidup.",
            items: [
                "Public Speaking",
                "Enterpreneurship",
                "Manajemen Waktu",
                "Teamwork",
            ],
            color: "bg-white text-slate-800 border border-slate-100",
            iconBg: "bg-accent text-primary",
            textColor: "text-slate-500",
        },
    ];
</script>

<section id="program" class="py-24 bg-white overflow-hidden">
    <div class="container mx-auto px-6">
        <div class="max-w-3xl mb-16">
            <h3
                class="text-4xl lg:text-5xl font-bold text-slate-900 mb-6 leading-tight"
            >
                Pengembangan Diri & <br />
                <span class="text-primary">Ekstrakurikuler</span>
            </h3>
            <p class="text-slate-500 text-lg leading-relaxed">
                Selain fokus pada hafalan, kami menyeimbangkan kegiatan santri
                dengan olahraga sunnah, pengembangan soft skills, dan seni
                Islami.
            </p>
        </div>

        <div class="grid lg:grid-cols-3 gap-8">
            {#each activities as activity}
                <div
                    class="{activity.color} p-10 rounded-[2.5rem] flex flex-col justify-between shadow-lg relative overflow-hidden group hover:-translate-y-2 transition-transform duration-300"
                >
                    <div>
                        <div
                            class="w-12 h-12 {activity.iconBg} rounded-2xl flex items-center justify-center mb-8 shadow-sm"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                class="h-6 w-6"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    stroke-width="2"
                                    d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
                                />
                            </svg>
                        </div>
                        <h4 class="text-2xl font-bold mb-4">
                            {activity.category}
                        </h4>
                        <p
                            class="text-sm {activity.textColor} mb-8 leading-relaxed font-medium"
                        >
                            {activity.description}
                        </p>
                    </div>

                    <div class="space-y-3">
                        {#each activity.items as item}
                            <div class="flex items-center gap-3">
                                <div
                                    class="w-2 h-2 rounded-full {activity.category ===
                                    'Seni & Akhlak'
                                        ? 'bg-accent'
                                        : 'bg-primary'}"
                                ></div>
                                <span class="font-bold text-sm tracking-wide"
                                    >{item}</span
                                >
                            </div>
                        {/each}
                    </div>
                </div>
            {/each}
        </div>
    </div>
</section>

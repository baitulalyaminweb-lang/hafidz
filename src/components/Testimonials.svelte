<script>
    const testimonials = [
        {
            name: "Orang Tua Santri",
            role: "Wali Santri Ikhwan",
            content:
                "Alhamdulillah, melalui program beasiswa ini, anak saya dapat menghafal Al-Qur'an dengan bimbingan ustadz yang sangat kompeten dan bersanad.",
            img: "https://i.pravatar.cc/150?u=fatimah",
        },
        {
            name: "Tokoh Masyarakat",
            role: "Lingkungan Seberang Ulu II",
            content:
                "Kehadiran Baitul Qur'an Al-Yamin memberikan warna baru bagi dakwah di Palembang, khususnya dalam mencetak generasi muda penghafal Qur'an.",
            img: "https://i.pravatar.cc/150?u=zul",
        },
        {
            name: "Donatur",
            role: "Pendukung Program Beasiswa",
            content:
                "Program 30 Juz Bersanad di sini sangat terukur. Sangat membahagiakan melihat semangat para santri dalam menghidupkan malam dengan Al-Qur'an.",
            img: "https://i.pravatar.cc/150?u=ahmad",
        },
    ];
</script>

<section
    id="testimoni"
    class="py-24 bg-emerald-950 text-white overflow-hidden relative"
>
    <div
        class="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"
    ></div>

    <div class="container mx-auto px-6 relative z-10">
        <div class="text-center max-w-3xl mx-auto mb-16">
            <h2
                class="text-accent font-bold uppercase tracking-widest text-sm mb-4"
            >
                Testimoni
            </h2>
            <h3 class="text-4xl font-bold mb-6">Cerita dari Mereka</h3>
            <p class="text-emerald-100/70">
                Dukungan dan kepercayaan kaum muslimin adalah amanah besar bagi
                kami untuk terus membina para penghafal Al-Qur'an.
            </p>
        </div>

        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {#each testimonials as testimony}
                <div
                    class="bg-white/5 backdrop-blur-sm p-8 rounded-[2.5rem] border border-white/10 hover:bg-white/10 transition-all duration-300"
                >
                    <div class="flex items-center gap-4 mb-6">
                        <img
                            src={testimony.img}
                            alt={testimony.name}
                            class="w-14 h-14 rounded-full border-2 border-accent"
                        />
                        <div>
                            <p class="font-bold text-lg">{testimony.name}</p>
                            <p
                                class="text-accent text-xs font-bold uppercase tracking-wider"
                            >
                                {testimony.role}
                            </p>
                        </div>
                    </div>
                    <p
                        class="italic text-emerald-50 opacity-80 leading-relaxed italic"
                    >
                        "{testimony.content}"
                    </p>
                </div>
            {/each}
        </div>
    </div>
</section>

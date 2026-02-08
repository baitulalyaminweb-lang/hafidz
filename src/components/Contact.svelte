<script>
    const contacts = [
        {
            title: "WhatsApp Admin",
            value: "+62 815-3225-4301",
            icon: "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z",
        },
        {
            title: "Lokasi",
            value: "Seberang Ulu II, Palembang",
            icon: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z",
        },
        {
            title: "Email",
            value: "bait.quran.alyamin@gmail.com",
            icon: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
        },
        {
            title: "Jam Operasional",
            value: "Setiap Hari (24 Jam)",
            icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
        },
    ];
</script>

<section id="kontak" class="py-24 bg-slate-50 relative">
    <div class="container mx-auto px-6">
        <div class="grid lg:grid-cols-2 gap-16">
            <div>
                <h2
                    class="text-accent font-bold uppercase tracking-widest text-sm mb-4"
                >
                    Hubungi Kami
                </h2>
                <h3 class="text-4xl lg:text-5xl font-bold text-primary mb-8">
                    Silaturahmi & Informasi Pendaftaran
                </h3>
                <p class="text-slate-500 mb-12">
                    Ingin mengetahui lebih dalam tentang beasiswa, kurikulum
                    bersanad, or fasilitas asrama? Kami siap melayani Anda.
                </p>

                <div class="grid sm:grid-cols-2 gap-8">
                    {#each contacts as item}
                        <div
                            class="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow"
                        >
                            <div
                                class="w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center text-primary mb-4"
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    class="h-5 w-5"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                        stroke-width="1.5"
                                        d={item.icon}
                                    />
                                </svg>
                            </div>
                            <h4
                                class="text-sm font-bold text-primary mb-1 uppercase tracking-wider"
                            >
                                {item.title}
                            </h4>
                            <p class="text-slate-600 font-medium">
                                {item.value}
                            </p>
                        </div>
                    {/each}
                </div>

                <div class="mt-12 flex items-center gap-6">
                    <p class="font-bold text-primary">Ikuti Kami:</p>
                    <div class="flex gap-4">
                        {#each ["Instagram", "YouTube", "Facebook"] as social}
                            <a
                                href={social === "Instagram"
                                    ? "https://www.instagram.com/bait.quran_alyamin"
                                    : "#"}
                                class="px-4 py-2 bg-white rounded-full text-xs font-bold text-slate-500 border border-slate-200 hover:bg-primary hover:text-white transition-all"
                                >{social}</a
                            >
                        {/each}
                    </div>
                </div>
            </div>

            <div
                class="relative min-h-[400px] rounded-[3rem] overflow-hidden border border-slate-200 shadow-2xl"
            >
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3984.346856513364!2d104.75789607497063!3d-2.986884996989448!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e3b75d774219743%3A0x6b6833f445404169!2sLrg.%20Agung%20II%2C%2013%20Ulu%2C%20Kec.%20Seberang%20Ulu%20II%2C%20Kota%20Palembang%2C%20Sumatera%20Selatan!5e0!3m2!1sid!2sid!4v1707474447474!5m2!1sid!2sid"
                    width="100%"
                    height="100%"
                    style="border:0; min-height: 400px;"
                    allowfullscreen=""
                    loading="lazy"
                    referrerpolicy="no-referrer-when-downgrade"
                    title="Lokasi Baitul Qur'an Al-Yamin"
                ></iframe>

                <div
                    class="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md p-6 rounded-2xl border border-white/50 shadow-lg"
                >
                    <h4 class="text-lg font-bold text-primary mb-1">
                        Alamat Kami
                    </h4>
                    <p class="text-slate-600 text-sm">
                        Jl. KH Azhari Lorong Agung II, Seberang Ulu II,
                        Palembang, Sumatera Selatan.
                    </p>
                </div>
            </div>
        </div>
    </div>
</section>

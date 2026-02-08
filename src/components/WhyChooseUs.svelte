<script>
    const items = [
        {
            title: "Bersanad & Mutqin",
            desc: "Bimbingan langsung tahfizh dengan sanad yang tersambung hingga ke Rasulullah SAW (Riwayat Imam 'Ashim, Hafs).",
            icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
        },
        {
            title: "Pembinaan Akhlak",
            desc: "Fokus pada pembentukan karakter Qur'ani dan adab islami melalui kajian kitab Turats dan seni Hadroh.",
            icon: "M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
        },
        {
            title: "Program Beasiswa",
            desc: "Tersedia program beasiswa gratis hingga 100% untuk santri berprestasi dan yang bersungguh-sungguh.",
            icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4",
        },
    ];
</script>

<section id="kenapa-kami" class="py-24 bg-slate-50">
    <div class="container mx-auto px-6">
        <div class="grid lg:grid-cols-2 gap-16 items-center">
            <div class="relative">
                <div
                    class="absolute -top-10 -left-10 w-32 h-32 bg-accent/20 rounded-full blur-3xl"
                ></div>
                <div
                    class="relative bg-white p-2 rounded-[3rem] shadow-2xl border border-slate-100 overflow-hidden"
                >
                    <img
                        src="https://images.unsplash.com/photo-1574367157576-90768e7af550?auto=format&fit=crop&q=80&w=1000"
                        alt="Library"
                        class="w-full h-[500px] object-cover rounded-[2.5rem]"
                    />
                    <div
                        class="absolute bottom-10 left-10 bg-primary/90 backdrop-blur-md p-6 rounded-2xl border border-white/10 text-white max-w-xs shadow-xl"
                    >
                        <p class="text-3xl font-bold mb-1">100%</p>
                        <p
                            class="text-sm opacity-80 uppercase tracking-widest font-semibold"
                        >
                            Fokus Tahfizh
                        </p>
                        <p class="mt-2 text-xs opacity-60">
                            Metode bimbingan intensif untuk hasil hafalan yang
                            mutqin dan lancar.
                        </p>
                    </div>
                </div>
            </div>

            <div>
                <h2
                    class="text-accent font-bold uppercase tracking-widest text-sm mb-4"
                >
                    Keunggulan Kami
                </h2>
                <h3
                    class="text-4xl lg:text-5xl font-bold text-primary mb-8 leading-tight"
                >
                    Mengapa Memilih Baitul Qur’an Al-Yamin?
                </h3>

                <div class="space-y-8">
                    {#each items as item}
                        <div class="flex gap-6 group">
                            <div
                                class="w-14 h-14 bg-white rounded-2xl flex-shrink-0 flex items-center justify-center text-primary shadow-sm border border-slate-100 group-hover:bg-primary group-hover:text-accent transition-all duration-300"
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
                                        d={item.icon}
                                    />
                                </svg>
                            </div>
                            <div>
                                <h4
                                    class="text-xl font-bold text-primary mb-2 group-hover:text-secondary transition-colors"
                                >
                                    {item.title}
                                </h4>
                                <p
                                    class="text-slate-500 leading-relaxed text-sm"
                                >
                                    {item.desc}
                                </p>
                            </div>
                        </div>
                    {/each}
                </div>

                <div
                    class="mt-12 p-8 bg-primary rounded-[2rem] text-white flex items-center justify-between shadow-xl"
                >
                    <div>
                        <p class="font-bold text-xl mb-1">
                            Ingin Bergabung Bersama Kami?
                        </p>
                        <p class="text-emerald-100 text-sm opacity-80">
                            Beasiswa khusus santri Ikhwan (Putra).
                        </p>
                    </div>
                    <a
                        href="/pendaftaran"
                        class="bg-accent text-primary p-4 rounded-xl hover:bg-white transition-all"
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
                                d="M14 5l7 7m0 0l-7 7m7-7H3"
                            />
                        </svg>
                    </a>
                </div>
            </div>
        </div>
    </div>
</section>

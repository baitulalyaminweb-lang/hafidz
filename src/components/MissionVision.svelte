<section id="visi-misi" class="py-24 bg-white">
    <div class="container mx-auto px-6">
        <div class="flex flex-col lg:flex-row gap-12">
            <div
                class="flex-1 bg-emerald-950 p-12 lg:p-16 rounded-[3rem] text-white relative overflow-hidden group"
            >
                <div
                    class="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full -mr-32 -mt-32 blur-3xl group-hover:bg-emerald-500/20 transition-all duration-700"
                ></div>
                <div class="relative z-10">
                    <div
                        class="w-12 h-12 bg-accent rounded-xl flex items-center justify-center text-primary mb-8 shadow-lg"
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
                                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                            />
                            <path
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                stroke-width="2"
                                d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                            />
                        </svg>
                    </div>
                    <h2
                        class="text-accent font-bold uppercase tracking-widest text-sm mb-4"
                    >
                        Visi Kami
                    </h2>
                    <h3
                        class="text-3xl lg:text-4xl font-bold mb-6 leading-tight"
                    >
                        Mencetak generasi penghafal Al-Qur'an berakhlak Qur'ani.
                    </h3>
                    <p class="text-emerald-100/70 leading-relaxed">
                        Kuat dalam ilmu agama, dan mampu aktif berdakwah melalui
                        pendekatan Qur'ani dengan standar hafalan bersanad.
                    </p>
                </div>
            </div>

            <div
                class="flex-1 bg-slate-50 p-12 lg:p-16 rounded-[3rem] border border-slate-100 group"
            >
                <div
                    class="w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-accent mb-8 shadow-sm"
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
                            d="M13 10V3L4 14h7v7l9-11h-7z"
                        />
                    </svg>
                </div>
                <h2
                    class="text-secondary font-bold uppercase tracking-widest text-sm mb-4"
                >
                    Misi Utama
                </h2>
                <ul class="space-y-6">
                    {#each ["Menyelenggarakan beasiswa hafalan Al-Qur’an 30 juz bersanad (Ashim & Hafs).", "Menjalankan kajian kitab Turats untuk pendalaman ilmu agama santri.", "Membina akhlak dan adab Qur'ani melalui seni Hadroh dan kegiatan rutin.", "Menyediakan program tahfizh putra (Ikhwan) dengan sistem Mukim & Non-Mukim."] as misi}
                        <li class="flex items-start gap-4">
                            <span
                                class="mt-1.5 flex h-2 w-2 rounded-full bg-secondary"
                            ></span>
                            <p
                                class="text-slate-600 text-sm lg:text-base leading-relaxed"
                            >
                                {misi}
                            </p>
                        </li>
                    {/each}
                </ul>
            </div>
        </div>
    </div>
</section>

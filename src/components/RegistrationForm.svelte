<script>
    const stats = [
        { val: "100%", label: "Beasiswa" },
        { val: "24 Jam", label: "Respon" },
        { val: "Gratis", label: "Konsultasi" },
        { val: "Mudah", label: "Proses" },
    ];
</script>

<section id="pendaftaran" class="py-24 bg-white relative">
    <div class="container mx-auto px-6 text-center">
        <div
            class="bg-primary rounded-[3rem] p-12 lg:p-24 text-white relative overflow-hidden shadow-2xl"
        >
            <div
                class="absolute inset-0 bg-linear-to-br from-emerald-400/10 to-transparent"
            ></div>
            <div class="relative z-10 max-w-3xl mx-auto">
                <h2
                    class="text-accent font-bold uppercase tracking-widest text-sm mb-6 underline decoration-accent/30 underline-offset-8"
                >
                    Ayo Bergabung
                </h2>
                <h3 class="text-4xl lg:text-6xl font-bold mb-8 leading-tight">
                    Siap Menjadi Penghafal Al-Qur'an Berakhlak Mulia?
                </h3>
                <p class="text-emerald-100/70 text-lg mb-12">
                    Jadilah bagian dari Baitul Qur’an Al-Yamin. Proses
                    pendaftaran kini lebih mudah secara online. Klik tombol di
                    bawah untuk mengisi formulir.
                </p>

                <div class="flex flex-col sm:flex-row gap-6 justify-center">
                    <a
                        href="/pendaftaran"
                        class="bg-accent text-primary px-12 py-5 rounded-2xl font-black text-xl hover:bg-white transition-all shadow-2xl shadow-accent/20"
                    >
                        Daftar Sekarang
                    </a>
                    <a
                        href="#kontak"
                        class="px-12 py-5 rounded-2xl font-bold text-xl border-2 border-white/20 hover:bg-white/10 transition-all backdrop-blur-sm"
                    >
                        Tanya Admin
                    </a>
                </div>

                <div
                    class="mt-16 pt-12 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-8"
                >
                    {#each stats as stat}
                        <div>
                            <p class="text-2xl font-black text-accent mb-1">
                                {stat.val}
                            </p>
                            <p
                                class="text-xs uppercase tracking-widest text-emerald-300 font-bold"
                            >
                                {stat.label}
                            </p>
                        </div>
                    {/each}
                </div>
            </div>
        </div>
    </div>
</section>

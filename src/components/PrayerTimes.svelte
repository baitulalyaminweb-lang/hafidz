<script>
    import { onMount } from "svelte";

    let time = $state("");
    let hijriDate = $state("");
    let prayerTimes = $state({
        Fajr: "--:--",
        Dhuhr: "--:--",
        Asr: "--:--",
        Maghrib: "--:--",
        Isha: "--:--",
    });
    let nextPrayer = $state("");

    function updateClock() {
        const now = new Date();
        time =
            now.toLocaleTimeString("id-ID", {
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
                hour12: false,
            }) + " WIB";
    }

    async function fetchPrayerTimes() {
        try {
            const response = await fetch(
                "https://api.aladhan.com/v1/timingsByCity?city=Palembang&country=Indonesia&method=11",
            );
            const result = await response.json();
            const data = result.data;

            prayerTimes = {
                Fajr: data.timings.Fajr,
                Dhuhr: data.timings.Dhuhr,
                Asr: data.timings.Asr,
                Maghrib: data.timings.Maghrib,
                Isha: data.timings.Isha,
            };

            hijriDate = `${data.date.hijri.day} ${data.date.hijri.month.en} ${data.date.hijri.year} H`;
            highlightNext(data.timings);
        } catch (error) {
            console.error("Gagal mengambil jadwal sholat:", error);
        }
    }

    function highlightNext(timings) {
        const now = new Date();
        const currentMinutes = now.getHours() * 60 + now.getMinutes();
        const prayers = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];

        for (let p of prayers) {
            const [h, m] = timings[p].split(":").map(Number);
            const prayerMinutes = h * 60 + m;

            if (prayerMinutes > currentMinutes) {
                nextPrayer = p;
                break;
            }
        }
        if (!nextPrayer) nextPrayer = "Fajr";
    }

    onMount(() => {
        updateClock();
        fetchPrayerTimes();
        const interval = setInterval(updateClock, 1000);
        return () => clearInterval(interval);
    });
</script>

<section class="py-12 bg-slate-50 relative overflow-hidden">
    <div class="container mx-auto px-6">
        <div
            class="bg-white rounded-[2.5rem] p-8 lg:p-12 shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col lg:flex-row items-center gap-12 relative overflow-hidden"
        >
            <div class="lg:w-1/3 text-center lg:text-left relative z-10">
                <div
                    class="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-700 rounded-full text-xs font-bold uppercase tracking-widest mb-6 border border-emerald-100"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        class="h-4 w-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="2"
                            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                        />
                        <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="2"
                            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                    </svg>
                    Palembang, Indonesia
                </div>
                <h2
                    class="text-5xl lg:text-6xl font-black text-primary mb-2 tracking-tighter tabular-nums"
                >
                    {time || "--:--:--"}
                </h2>
                <p class="text-secondary font-bold text-lg mb-4">
                    {hijriDate || "..."}
                </p>
                <p class="text-slate-400 text-sm font-medium">
                    Jadwal sholat otomatis berdasarkan lokasi Anda.
                </p>
            </div>

            <div
                class="lg:flex-1 grid grid-cols-2 md:grid-cols-5 gap-4 relative z-10 w-full"
            >
                {#each Object.entries(prayerTimes) as [name, val]}
                    <div
                        class="p-6 rounded-3xl border transition-all duration-500 flex flex-col items-center justify-center gap-3 {nextPrayer ===
                        name
                            ? 'bg-primary text-white border-primary shadow-2xl shadow-primary/30 scale-105 ring-4 ring-primary/10'
                            : 'bg-white text-slate-400 border-slate-100 hover:border-emerald-200'}"
                    >
                        <span
                            class="text-[10px] uppercase font-black tracking-[0.2em]"
                            class:text-accent={nextPrayer === name}
                            class:text-slate-400={nextPrayer !== name}
                        >
                            >{name === "Fajr"
                                ? "Subuh"
                                : name === "Dhuhr"
                                  ? "Dzuhur"
                                  : name === "Asr"
                                    ? "Ashar"
                                    : name === "Maghrib"
                                      ? "Maghrib"
                                      : "Isya"}</span
                        >
                        <span class="text-2xl font-black tabular-nums"
                            >{val}</span
                        >
                        {#if nextPrayer === name}
                            <span
                                class="text-[9px] bg-accent text-primary px-3 py-1 rounded-full font-bold animate-pulse"
                                >SELANJUTNYA</span
                            >
                        {/if}
                    </div>
                {/each}
            </div>

            <div
                class="absolute right-0 bottom-0 opacity-[0.03] pointer-events-none"
            >
                <svg class="w-96 h-96" viewBox="0 0 24 24" fill="currentColor">
                    <path
                        d="M12,2L4.5,20.29L5.21,21L12,18L18.79,21L19.5,20.29L12,2Z"
                    />
                </svg>
            </div>
        </div>
    </div>
</section>

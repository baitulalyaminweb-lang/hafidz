<script>
    import { onMount } from "svelte";
    import { createClient } from "@supabase/supabase-js";

    // Initialize Supabase client for public data fetching
    const supabaseUrl = import.meta.env.PUBLIC_SUPABASE_URL;
    const supabaseKey = import.meta.env.PUBLIC_SUPABASE_ANON_KEY;
    const supabase = createClient(supabaseUrl, supabaseKey);

    let team = [];
    let loading = true;

    // Default Static Data (Fallback)
    const defaultTeam = [
        {
            name: "Ustadz Pembimbing",
            role: "Kepala Tahfidz (Mutqin Sanad 30 Juz)",
            image_url: "https://i.pravatar.cc/150?u=ustadz1",
        },
        {
            name: "Ustadz Pengajar",
            role: "Pembimbing Kitab Turats",
            image_url: "https://i.pravatar.cc/150?u=ustadz2",
        },
        {
            name: "Ustadz Pembina",
            role: "Pelatih Seni Hadroh & Seni Islami",
            image_url: "https://i.pravatar.cc/150?u=ustadz3",
        },
        {
            name: "Panitia PSB",
            role: "Administrasi & Pendaftaran",
            image_url: "https://i.pravatar.cc/150?u=panitia",
        },
    ];

    onMount(async () => {
        try {
            const { data, error } = await supabase
                .from("teachers")
                .select("*")
                .order("created_at", { ascending: true });

            if (error) throw error;
            team = data && data.length > 0 ? data : defaultTeam;
        } catch (e) {
            console.error("Error fetching teachers:", e);
            team = defaultTeam; // Fallback on error
        } finally {
            loading = false;
        }
    });
</script>

<section id="tim" class="py-24 bg-white">
    <div class="container mx-auto px-6">
        <div class="text-center max-w-2xl mx-auto mb-16">
            <h2
                class="text-accent font-bold uppercase tracking-widest text-sm mb-4"
            >
                Tim Pengasuh
            </h2>
            <h3 class="text-4xl font-bold text-primary mb-4">
                Dibimbing oleh Para Masyayikh & Asatidz
            </h3>
            <p class="text-slate-500">
                Kami memiliki tim pengajar yang berdedikasi tinggi dalam
                membentuk generasi hafizh Al-Qur'an yang beradab.
            </p>
        </div>

        {#if loading}
            <div class="text-center text-slate-400 py-12">
                Memuat data pengajar...
            </div>
        {:else if team.length === 0}
            <div class="text-center text-slate-400 py-12">
                Belum ada data pengajar.
            </div>
        {:else}
            <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
                {#each team as member}
                    <div class="text-center group bg-white p-4 rounded-3xl">
                        <div
                            class="relative w-32 h-32 md:w-48 md:h-48 mx-auto mb-4 md:mb-6"
                        >
                            <div
                                class="absolute inset-0 bg-accent rounded-[2rem] md:rounded-[3rem] rotate-3 group-hover:rotate-6 transition-transform duration-500"
                            ></div>
                            <img
                                src={member.image_url ||
                                    `https://i.pravatar.cc/150?u=${member.name}`}
                                alt={member.name}
                                class="absolute inset-0 w-full h-full object-cover rounded-[2rem] md:rounded-[3rem] border-4 border-white shadow-xl"
                            />
                        </div>
                        <h4
                            class="text-lg md:text-xl font-bold text-primary mb-1"
                        >
                            {member.name}
                        </h4>
                        <p
                            class="text-secondary text-xs md:text-sm font-semibold"
                        >
                            {member.role}
                        </p>
                    </div>
                {/each}
            </div>
        {/if}
    </div>
</section>

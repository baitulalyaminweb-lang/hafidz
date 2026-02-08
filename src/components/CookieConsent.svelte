<script>
    import { onMount } from "svelte";
    import { fade, fly } from "svelte/transition";

    let showBanner = false;

    onMount(() => {
        const consent = localStorage.getItem("cookieConsent");
        if (!consent) {
            setTimeout(() => {
                showBanner = true;
            }, 1000);
        }
    });

    function acceptCookies() {
        localStorage.setItem("cookieConsent", "accepted");
        showBanner = false;
    }

    function declineCookies() {
        localStorage.setItem("cookieConsent", "declined");
        showBanner = false;
    }
</script>

{#if showBanner}
    <div
        transition:fly={{ y: 50, duration: 500 }}
        class="fixed bottom-0 left-0 right-0 z-[100] p-4 md:p-6"
    >
        <div
            class="max-w-4xl mx-auto bg-white/90 backdrop-blur-md border border-slate-200 shadow-2xl rounded-2xl p-6 md:flex items-center justify-between gap-6"
        >
            <div class="mb-4 md:mb-0">
                <h4 class="font-bold text-primary text-lg mb-2">
                    Kami Menghargai Privasi Anda
                </h4>
                <p class="text-slate-600 text-sm leading-relaxed">
                    Kami menggunakan cookie untuk meningkatkan pengalaman Anda
                    di situs web Baitul Qur’an Al-Yamin. Dengan melanjutkan,
                    Anda menyetujui <a
                        href="/privacy-policy"
                        class="text-primary underline hover:text-secondary"
                        >Kebijakan Privasi</a
                    > kami.
                </p>
            </div>
            <div class="flex items-center gap-3 shrink-0">
                <button
                    onclick={declineCookies}
                    class="px-6 py-2.5 rounded-xl text-slate-500 font-bold hover:bg-slate-100 transition-colors text-sm"
                >
                    Tolak
                </button>
                <button
                    onclick={acceptCookies}
                    class="px-6 py-2.5 rounded-xl bg-primary text-white font-bold hover:bg-secondary transition-colors text-sm shadow-lg shadow-primary/20"
                >
                    Terima Semua
                </button>
            </div>
        </div>
    </div>
{/if}

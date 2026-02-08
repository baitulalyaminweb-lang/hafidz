<script>
    import { fade, fly, slide, scale } from "svelte/transition";

    let step = $state(1);
    let isSubmitting = $state(false);
    let formSuccess = $state(false);

    let formData = $state({
        fullName: "",
        birthInfo: "",
        parentName: "",
        whatsapp: "",
        school: "",
        program: "",
        motivation: "",
    });

    const steps = [
        {
            name: "Personal",
            icon: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z",
        },
        {
            name: "Akademik",
            icon: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5S19.832 5.477 21 6.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253",
        },
        {
            name: "Review",
            icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012-2",
        },
    ];

    function validateStep(currentStep) {
        if (currentStep === 1) {
            return (
                formData.fullName &&
                formData.birthInfo &&
                formData.parentName &&
                formData.whatsapp
            );
        }
        if (currentStep === 2) {
            return formData.school && formData.program && formData.motivation;
        }
        return true;
    }

    function nextStep() {
        if (!validateStep(step)) {
            alert("Mohon lengkapi semua data sebelum melanjutkan.");
            return;
        }
        if (step < 3) step++;
    }

    function prevStep() {
        if (step > 1) step--;
    }

    async function handleSubmit(e) {
        e.preventDefault();

        if (!validateStep(1) || !validateStep(2)) {
            alert("Data belum lengkap. Mohon periksa kembali.");
            return;
        }

        isSubmitting = true;
        try {
            const resp = await fetch("/api/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });
            const result = await resp.json();
            if (result.success) {
                window.location.href = result.whatsappUrl;
            } else {
                alert("Gagal: " + result.error);
            }
        } catch (err) {
            console.error(err);
            alert("Sistem Error. Silakan coba lagi.");
        } finally {
            isSubmitting = false;
        }
    }
</script>

<div class="container mx-auto px-4 -mt-24 relative z-30 pb-24">
    <div
        class="bg-white/80 backdrop-blur-2xl rounded-[3rem] shadow-2xl p-6 lg:p-16 border border-white max-w-5xl mx-auto overflow-hidden relative"
    >
        {#if !formSuccess}
            <div
                class="flex items-center justify-between mb-16 max-w-3xl mx-auto relative z-10"
            >
                {#each steps as s, i}
                    {@const currentIdx = i + 1}
                    <div
                        class="flex flex-col items-center gap-3 relative flex-1"
                    >
                        <div
                            class="w-12 h-12 sm:w-16 sm:h-16 rounded-3xl flex items-center justify-center transition-all duration-500 shadow-lg {step >
                            currentIdx
                                ? 'bg-primary text-accent'
                                : step === currentIdx
                                  ? 'bg-secondary text-white scale-110'
                                  : 'bg-slate-100 text-slate-400 opacity-60'}"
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
                                    d={s.icon}
                                />
                            </svg>
                        </div>
                        <span
                            class="hidden sm:block text-[10px] font-black uppercase tracking-widest {step >=
                            currentIdx
                                ? 'text-primary'
                                : 'text-slate-300'}">{s.name}</span
                        >
                        {#if i < steps.length - 1}
                            <div
                                class="absolute left-1/2 w-full h-[2px] bg-slate-100 -z-10 top-6 sm:top-8 overflow-hidden"
                            >
                                <div
                                    class="h-full bg-primary transition-all duration-700"
                                    style="width: {step > currentIdx
                                        ? '100%'
                                        : '0%'}"
                                ></div>
                            </div>
                        {/if}
                    </div>
                {/each}
            </div>

            <form onsubmit={handleSubmit} class="relative z-10">
                {#if step === 1}
                    <div
                        in:fly={{ y: 20, duration: 500 }}
                        class="grid md:grid-cols-2 gap-8"
                    >
                        <div class="space-y-3">
                            <label
                                for="name"
                                class="text-xs font-black text-slate-400 uppercase tracking-widest pl-2"
                                >Nama Lengkap</label
                            >
                            <input
                                id="name"
                                type="text"
                                bind:value={formData.fullName}
                                required
                                class="w-full px-8 py-5 rounded-[2rem] bg-slate-50 border-2 border-transparent focus:border-secondary focus:bg-white transition-all outline-none font-bold shadow-inner"
                                placeholder="Nama sesuai akta"
                            />
                        </div>
                        <div class="space-y-3">
                            <label
                                for="birth"
                                class="text-xs font-black text-slate-400 uppercase tracking-widest pl-2"
                                >Kota & Tgl Lahir</label
                            >
                            <input
                                id="birth"
                                type="text"
                                bind:value={formData.birthInfo}
                                required
                                class="w-full px-8 py-5 rounded-[2rem] bg-slate-50 border-2 border-transparent focus:border-secondary focus:bg-white transition-all outline-none font-bold shadow-inner"
                                placeholder="Jakarta, 01-01-2012"
                            />
                        </div>
                        <div class="space-y-3">
                            <label
                                for="parent"
                                class="text-xs font-black text-slate-400 uppercase tracking-widest pl-2"
                                >Orang Tua</label
                            >
                            <input
                                id="parent"
                                type="text"
                                bind:value={formData.parentName}
                                required
                                class="w-full px-8 py-5 rounded-[2rem] bg-slate-50 border-2 border-transparent focus:border-secondary focus:bg-white transition-all outline-none font-bold shadow-inner"
                                placeholder="Nama ayah/ibu"
                            />
                        </div>
                        <div class="space-y-3">
                            <label
                                for="wa"
                                class="text-xs font-black text-slate-400 uppercase tracking-widest pl-2"
                                >WhatsApp</label
                            >
                            <input
                                id="wa"
                                type="tel"
                                bind:value={formData.whatsapp}
                                required
                                class="w-full px-8 py-5 rounded-[2rem] bg-slate-50 border-2 border-transparent focus:border-secondary focus:bg-white transition-all outline-none font-bold shadow-inner"
                                placeholder="0812xxxx"
                            />
                        </div>
                    </div>
                {:else if step === 2}
                    <div in:fly={{ y: 20, duration: 500 }} class="space-y-8">
                        <div class="grid md:grid-cols-2 gap-8">
                            <div class="space-y-3">
                                <label
                                    for="school"
                                    class="text-xs font-black text-slate-400 uppercase tracking-widest pl-2"
                                    >Asal Sekolah</label
                                >
                                <input
                                    id="school"
                                    type="text"
                                    bind:value={formData.school}
                                    class="w-full px-8 py-5 rounded-[2rem] bg-slate-50 border-2 border-transparent focus:border-secondary focus:bg-white transition-all outline-none font-bold shadow-inner"
                                    placeholder="SDIT / Madrasah"
                                />
                            </div>
                            <div class="space-y-3">
                                <label
                                    for="program"
                                    class="text-xs font-black text-slate-400 uppercase tracking-widest pl-2"
                                    >Pilihan Program</label
                                >
                                <div class="relative">
                                    <select
                                        id="program"
                                        bind:value={formData.program}
                                        class="w-full px-8 py-5 rounded-[2rem] bg-slate-50 border-2 border-transparent focus:border-secondary focus:bg-white transition-all outline-none font-bold shadow-inner appearance-none cursor-pointer"
                                    >
                                        <option value="" disabled selected
                                            >Pilih Program</option
                                        >
                                        <option
                                            >Tahfizh 30 Juz Bersanad (Mukim)</option
                                        >
                                        <option
                                            >Tahfizh 30 Juz Bersanad (Non-Mukim)</option
                                        >
                                        <option
                                            >Kajian Kitab Turats & Adab</option
                                        >
                                    </select>
                                    <div
                                        class="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-primary"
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
                                                d="M19 9l-7 7-7-7"
                                            />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="space-y-3">
                            <label
                                for="motive"
                                class="text-xs font-black text-slate-400 uppercase tracking-widest pl-2"
                                >Motivasi</label
                            >
                            <textarea
                                id="motive"
                                rows="4"
                                bind:value={formData.motivation}
                                class="w-full px-8 py-5 rounded-[2rem] bg-slate-50 border-2 border-transparent focus:border-secondary focus:bg-white transition-all outline-none font-medium shadow-inner resize-none"
                                placeholder="Mengapa ingin mendaftar?"
                            ></textarea>
                        </div>
                    </div>
                {:else if step === 3}
                    <div
                        in:fly={{ y: 20, duration: 500 }}
                        class="max-w-2xl mx-auto"
                    >
                        <h4
                            class="text-2xl font-black text-primary mb-6 text-center"
                        >
                            Review Data Pendaftaran
                        </h4>

                        <div
                            class="bg-slate-50 rounded-[2.5rem] p-8 space-y-4 border border-slate-100 mb-8"
                        >
                            <div
                                class="grid grid-cols-3 gap-2 border-b border-slate-100 pb-2"
                            >
                                <span
                                    class="text-xs font-bold text-slate-400 uppercase"
                                    >Nama</span
                                >
                                <span class="col-span-2 font-bold text-primary"
                                    >{formData.fullName}</span
                                >
                            </div>
                            <div
                                class="grid grid-cols-3 gap-2 border-b border-slate-100 pb-2"
                            >
                                <span
                                    class="text-xs font-bold text-slate-400 uppercase"
                                    >Tgl Lahir</span
                                >
                                <span class="col-span-2 font-bold text-primary"
                                    >{formData.birthInfo}</span
                                >
                            </div>
                            <div
                                class="grid grid-cols-3 gap-2 border-b border-slate-100 pb-2"
                            >
                                <span
                                    class="text-xs font-bold text-slate-400 uppercase"
                                    >Orang Tua</span
                                >
                                <span class="col-span-2 font-bold text-primary"
                                    >{formData.parentName}</span
                                >
                            </div>
                            <div
                                class="grid grid-cols-3 gap-2 border-b border-slate-100 pb-2"
                            >
                                <span
                                    class="text-xs font-bold text-slate-400 uppercase"
                                    >WhatsApp</span
                                >
                                <span class="col-span-2 font-bold text-primary"
                                    >{formData.whatsapp}</span
                                >
                            </div>
                            <div
                                class="grid grid-cols-3 gap-2 border-b border-slate-100 pb-2"
                            >
                                <span
                                    class="text-xs font-bold text-slate-400 uppercase"
                                    >Sekolah</span
                                >
                                <span class="col-span-2 font-bold text-primary"
                                    >{formData.school}</span
                                >
                            </div>
                            <div
                                class="grid grid-cols-3 gap-2 border-b border-slate-100 pb-2"
                            >
                                <span
                                    class="text-xs font-bold text-slate-400 uppercase"
                                    >Program</span
                                >
                                <span class="col-span-2 font-bold text-primary"
                                    >{formData.program}</span
                                >
                            </div>
                        </div>

                        <div class="text-center space-y-6">
                            <div class="flex items-center gap-4 justify-center">
                                <input
                                    type="checkbox"
                                    required
                                    id="confirm"
                                    class="w-6 h-6 rounded-lg text-primary accent-primary"
                                />
                                <label
                                    for="confirm"
                                    class="text-sm font-bold text-slate-500 text-left"
                                >
                                    Saya menyatakan data di atas benar.
                                </label>
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                class="w-full bg-primary text-accent py-6 rounded-[2.5rem] font-black text-2xl shadow-xl hover:scale-[1.02] transition-all disabled:opacity-50"
                            >
                                {isSubmitting
                                    ? "Mengirim..."
                                    : "Kirim Sekarang"}
                            </button>
                        </div>
                    </div>
                {/if}

                <div
                    class="flex justify-between items-center mt-20 pt-10 border-t border-slate-100"
                >
                    {#if step > 1}
                        <button
                            type="button"
                            onclick={prevStep}
                            class="px-8 py-4 text-primary font-black uppercase tracking-widest"
                            >Kembali</button
                        >
                    {:else}
                        <span></span>
                    {/if}

                    {#if step < 3}
                        <button
                            type="button"
                            onclick={nextStep}
                            class="bg-primary text-accent px-12 py-5 rounded-[2rem] font-black text-lg shadow-xl hover:bg-secondary hover:text-white transition-all flex items-center gap-3"
                        >
                            Lanjut
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                class="h-5 w-5"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                ><path
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    stroke-width="2"
                                    d="M14 5l7 7-7 7"
                                /></svg
                            >
                        </button>
                    {/if}
                </div>
            </form>
        {:else}
            <div in:scale={{ duration: 800 }} class="text-center py-20">
                <div
                    class="w-24 h-24 bg-emerald-500 rounded-[2.5rem] inline-flex items-center justify-center text-white mb-8 shadow-2xl"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        class="h-12 w-12"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        ><path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="3"
                            d="M5 13l4 4L19 7"
                        /></svg
                    >
                </div>
                <h2 class="text-4xl font-black text-primary mb-4">Berhasil!</h2>
                <p class="text-slate-500 mb-10">Data Anda telah kami terima.</p>
                <a
                    href="/"
                    class="bg-primary text-accent px-12 py-5 rounded-2xl font-black text-xl"
                    >Selesai</a
                >
            </div>
        {/if}
    </div>
</div>

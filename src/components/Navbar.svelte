<script>
  import { onMount } from "svelte";
  let isScrolled = $state(false);

  onMount(() => {
    const handleScroll = () => {
      isScrolled = window.scrollY > 20;
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  });
</script>

<nav
  class="fixed top-0 left-0 w-full z-50 transition-all duration-300 {isScrolled
    ? 'bg-white/80 backdrop-blur-md shadow-sm py-3'
    : 'bg-transparent py-5'}"
>
  <div class="container mx-auto px-6 flex justify-between items-center">
    <div class="flex items-center gap-2">
      <img src="/logo.png" alt="Logo" class="w-10 h-10 object-contain" />
      <span class="text-xl font-bold text-primary tracking-tight"
        >Baitul Qur’an Al-Yamin</span
      >
    </div>

    <div class="hidden lg:flex items-center gap-8 font-medium">
      <a
        href="#kenapa-kami"
        class="text-primary hover:text-secondary transition-colors text-sm uppercase tracking-wider font-bold"
        >Kenapa Kami</a
      >
      <a
        href="#visi-misi"
        class="text-primary hover:text-secondary transition-colors text-sm uppercase tracking-wider font-bold"
        >Visi & Misi</a
      >

      <a
        href="#program"
        class="text-primary hover:text-secondary transition-colors text-sm uppercase tracking-wider font-bold"
        >Program</a
      >
      <a
        href="#fasilitas"
        class="text-primary hover:text-secondary transition-colors text-sm uppercase tracking-wider font-bold"
        >Fasilitas</a
      >
      <a
        href="#kontak"
        class="text-primary hover:text-secondary transition-colors text-sm uppercase tracking-wider font-bold"
        >Kontak</a
      >
      <a
        href="/pendaftaran"
        class="bg-primary text-emerald-50 px-6 py-2.5 rounded-full hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 text-sm font-bold"
      >
        Daftar
      </a>
    </div>

    <button class="md:hidden text-primary" aria-label="Menu">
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
          d="M4 6h16M4 12h16M4 18h16"
        />
      </svg>
    </button>
  </div>
</nav>

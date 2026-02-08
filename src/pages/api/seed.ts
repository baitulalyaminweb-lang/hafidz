import type { APIRoute } from "astro";
import { supabase } from "../../lib/supabase";

export const GET: APIRoute = async () => {
    try {



        const { count } = await supabase.from("teachers").select("*", { count: 'exact', head: true });

        if (count === 0) {
            await supabase.from("teachers").insert([
                { name: 'Ustadz Pembimbing', role: 'Kepala Tahfidz', image_url: 'https://i.pravatar.cc/150?u=ustadz1' },
                { name: 'Ustadz Pengajar', role: 'Pembimbing Kitab Turats', image_url: 'https://i.pravatar.cc/150?u=ustadz2' },
                { name: 'Ustadz Pembina', role: 'Pelatih Seni Hadroh', image_url: 'https://i.pravatar.cc/150?u=ustadz3' },
                { name: 'Panitia PSB', role: 'Administrasi', image_url: 'https://i.pravatar.cc/150?u=panitia' }
            ]);
        }

        return new Response(JSON.stringify({ success: true, message: "Database seeded successfully" }), { status: 200 });
    } catch (error: any) {
        return new Response(JSON.stringify({ success: false, error: error.message }), { status: 500 });
    }
};

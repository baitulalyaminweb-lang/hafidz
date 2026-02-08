
import type { APIRoute } from "astro";
import { createClient } from "@supabase/supabase-js";

export const POST: APIRoute = async ({ request }) => {
    try {
        const data = await request.json();


        const sanitize = (str: string) => str.replace(/[<>]/g, '').trim();

        const fullName = sanitize(data.fullName || '');
        const parentName = sanitize(data.parentName || '');
        const whatsapp = sanitize(data.whatsapp || '');
        const motivation = sanitize(data.motivation || '');
        const birthInfo = sanitize(data.birthInfo || '');
        const school = sanitize(data.school || '');
        const program = sanitize(data.program || '');


        if (!fullName || !whatsapp || !parentName) {
            return new Response(JSON.stringify({
                success: false,
                error: "Data tidak lengkap"
            }), { status: 400 });
        }



        const supabase = createClient(
            import.meta.env.PUBLIC_SUPABASE_URL,
            import.meta.env.PUBLIC_SUPABASE_ANON_KEY
        );

        const { error } = await supabase.from("registrations").insert([
            {
                full_name: fullName,
                birth_info: birthInfo,
                parent_name: parentName,
                whatsapp_number: whatsapp,
                previous_school: school,
                program_choice: program,
                motivation: motivation,
                status: "Pending"
            },
        ]);

        if (error) {
            console.error("Supabase Error:", error);
            return new Response(JSON.stringify({
                success: false,
                error: error.message
            }), { status: 500 });
        }


        const adminPhone = "6281532254301";
        const message = encodeURIComponent(
            `Assalamu'alaikum Admin, saya ingin konfirmasi pendaftaran santri baru:\n\n` +
            `Nama: ${fullName}\n` +
            `Wali: ${parentName}\n` +
            `Program: ${program}\n\n` +
            `Mohon arahannya untuk proses selanjutnya. Terima kasih.`
        );
        const whatsappUrl = `https://wa.me/${adminPhone}?text=${message}`;

        return new Response(JSON.stringify({
            success: true,
            whatsappUrl
        }));

    } catch (err) {
        console.error("Server Error:", err);
        return new Response(JSON.stringify({
            success: false,
            error: "Internal Server Error"
        }), { status: 500 });
    }
};

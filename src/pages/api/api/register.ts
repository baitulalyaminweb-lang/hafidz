import type { APIRoute } from "astro";
import { supabase } from "../../../lib/supabase";

export const POST: APIRoute = async ({ request, redirect }) => {
    try {
        const data = await request.json();


        const { error } = await supabase
            .from('registrations')
            .insert([
                {
                    full_name: data.fullName,
                    birth_info: data.birthInfo,
                    parent_name: data.parentName,
                    whatsapp_number: data.whatsapp,
                    previous_school: data.school,
                    program_choice: data.program,
                    motivation: data.motivation
                }
            ]);

        if (error) throw error;



        const apiKey = "284160"; // Simplified for now or use import.meta.env.CALLMEBOT_API_KEY
        const adminPhone = "+6281234567890";
        const message = encodeURIComponent(`🚨 *Pendaftaran Baru Sdr/i ${data.fullName}* dari ${data.birthInfo.split(',')[0]} telah diterima sistem Hafidz Center.`);


        fetch(`https://api.callmebot.com/whatsapp.php?phone=${adminPhone}&text=${message}&apikey=${apiKey}`)
            .catch(err => console.error("Notification failed:", err));

        return new Response(JSON.stringify({ success: true }), { status: 200 });
    } catch (err: any) {
        console.error("Registration Error:", err);
        return new Response(JSON.stringify({ success: false, error: err.message }), { status: 500 });
    }
};

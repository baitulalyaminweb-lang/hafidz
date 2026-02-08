import type { APIRoute } from "astro";
import { supabase } from "../../../lib/supabase";

export const POST: APIRoute = async ({ request, locals }) => {
    const { supabase } = locals;
    try {
        const { id } = await request.json();

        if (!id) {
            return new Response("ID is required", { status: 400 });
        }

        const { error } = await supabase
            .from("registrations")
            .update({ status: "Verified" })
            .eq("id", id);

        if (error) {
            return new Response(error.message, { status: 500 });
        }

        return new Response(JSON.stringify({ success: true }), { status: 200 });
    } catch (error: any) {
        return new Response(error.message, { status: 500 });
    }
};

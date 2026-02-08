import type { APIRoute } from "astro";
import { supabase } from "../../../lib/supabase";

export const PUT: APIRoute = async ({ request, locals }) => {
    const { supabase } = locals;
    try {
        const data = await request.json();
        const { id, ...updates } = data;

        if (!id) return new Response("ID is required", { status: 400 });

        const { error } = await supabase
            .from("registrations")
            .update(updates)
            .eq("id", id);

        if (error) return new Response(error.message, { status: 500 });

        return new Response(JSON.stringify({ success: true }), { status: 200 });
    } catch (error) {
        return new Response(error.message, { status: 500 });
    }
};

export const DELETE: APIRoute = async ({ request, locals }) => {
    const { supabase } = locals;
    try {
        const { id } = await request.json();

        if (!id) return new Response("ID is required", { status: 400 });

        const { error } = await supabase
            .from("registrations")
            .delete()
            .eq("id", id);

        if (error) return new Response(error.message, { status: 500 });

        return new Response(JSON.stringify({ success: true }), { status: 200 });
    } catch (error) {
        return new Response(error.message, { status: 500 });
    }
};

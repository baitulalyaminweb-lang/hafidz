import type { APIRoute } from "astro";
import { supabase } from "../../../lib/supabase";

export const POST: APIRoute = async ({ request, locals }) => {

    const { user } = locals;
    if (!user) {
        return new Response("Unauthorized", { status: 401 });
    }

    try {
        const formData = await request.formData();
        const name = formData.get("name")?.toString();
        const role = formData.get("role")?.toString();
        const imageFile = formData.get("image") as File;


        if (!name || !role) {
            return new Response("Name and Role are required", { status: 400 });
        }

        let image_url = `https://i.pravatar.cc/150?u=${encodeURIComponent(name)}`;


        if (imageFile && imageFile.size > 0) {

            if (imageFile.size > 2 * 1024 * 1024) {
                return new Response("File too large (max 2MB)", { status: 400 });
            }

            const fileExt = imageFile.name.split('.').pop();
            const fileName = `${Date.now()}-${name.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.${fileExt}`;
            const filePath = `avatars/${fileName}`;

            const { data: uploadData, error: uploadError } = await supabase
                .storage
                .from('pengajar')
                .upload(filePath, imageFile);

            if (uploadError) throw uploadError;


            const { data: publicUrlData } = supabase
                .storage
                .from('pengajar')
                .getPublicUrl(filePath);

            image_url = publicUrlData.publicUrl;
        }

        const { error } = await supabase
            .from("teachers")
            .insert([{
                name,
                role,
                image_url
            }]);

        if (error) throw error;

        return new Response(JSON.stringify({ success: true }), { status: 200 });
    } catch (error: any) {
        return new Response(error.message || "Server Error", { status: 500 });
    }
};

export const DELETE: APIRoute = async ({ request, locals }) => {

    const { user } = locals;
    if (!user) {
        return new Response("Unauthorized", { status: 401 });
    }

    try {
        const data = await request.json();

        if (!data.id) {
            return new Response("ID required", { status: 400 });
        }


        const { data: teacher, error: fetchError } = await supabase
            .from("teachers")
            .select("image_url")
            .eq("id", data.id)
            .single();

        if (fetchError) throw fetchError;

        if (teacher?.image_url && teacher.image_url.includes("pengajar")) {


            const path = teacher.image_url.split('/pengajar/')[1];
            if (path) {
                await supabase.storage.from('pengajar').remove([path]);
            }
        }


        const { error } = await supabase
            .from("teachers")
            .delete()
            .eq("id", data.id);

        if (error) throw error;

        return new Response(JSON.stringify({ success: true }), { status: 200 });
    } catch (error: any) {
        return new Response(error.message, { status: 500 });
    }
};

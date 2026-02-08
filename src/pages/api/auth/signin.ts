
import type { APIRoute } from "astro";
import { createServerClient, parseCookieHeader } from "@supabase/ssr";

export const GET: APIRoute = async ({ redirect }) => {
    return redirect("/login");
};

export const POST: APIRoute = async ({ request, cookies }) => {
    const formData = await request.formData();
    const email = formData.get("email")?.toString();
    const password = formData.get("password")?.toString();

    if (!email || !password) {
        return new Response("Email and password are required", { status: 400 });
    }

    const supabaseUrl = import.meta.env.PUBLIC_SUPABASE_URL;
    const supabaseKey = import.meta.env.PUBLIC_SUPABASE_ANON_KEY;

    console.log(`[Auth] Using Supabase URL: ${supabaseUrl ? supabaseUrl.substring(0, 15) + "..." : "UNDEFINED"}`);
    console.log(`[Auth] Using Supabase Key: ${supabaseKey ? "PRESENT" : "MISSING"}`);

    if (!supabaseUrl || !supabaseKey) {
        console.error("[Auth] Missing credentials");
        return new Response("Server configuration error", { status: 500 });
    }

    const supabase = createServerClient(
        supabaseUrl,
        supabaseKey,
        {
            cookies: {
                getAll() {
                    return parseCookieHeader(request.headers.get("Cookie") ?? "").map((cookie) => ({
                        name: cookie.name,
                        value: cookie.value || "",
                    }));
                },
                setAll(cookiesToSet) {
                    cookiesToSet.forEach(({ name, value, options }) => {
                        cookies.set(name, value, options);
                    });
                },
            },
        }
    );

    console.log(`[Auth] Attempting login for: ${email}`);

    const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
    });

    if (error) {
        console.error("[Auth] Signin Error:", error);
        return new Response(error.message, { status: 401 });
    }

    console.log("[Auth] Login successful for:", data.user?.email);

    return new Response(JSON.stringify({ success: true }), {
        status: 200,

    });
};

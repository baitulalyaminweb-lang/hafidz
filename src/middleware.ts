
import { defineMiddleware } from "astro/middleware";
import { createServerClient, parseCookieHeader } from "@supabase/ssr";

export const onRequest = defineMiddleware(async ({ locals, request, cookies }, next) => {
    const supabase = createServerClient(
        import.meta.env.PUBLIC_SUPABASE_URL,
        import.meta.env.PUBLIC_SUPABASE_ANON_KEY,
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

    const { data: { user } } = await supabase.auth.getUser();


    const url = new URL(request.url);
    if (url.pathname.startsWith("/admin") && !user) {
        return new Response(null, {
            status: 302,
            headers: { Location: "/login" },
        });
    }

    locals.supabase = supabase;
    locals.user = user;

    return next();
});

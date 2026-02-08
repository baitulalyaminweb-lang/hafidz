import type { APIRoute } from "astro";

export const POST: APIRoute = async ({ request, cookies, redirect }) => {
    const data = await request.formData();
    const username = data.get("username");
    const password = data.get("password");


    if (username === "admin" && password === "hafidz2026") {

        cookies.set("admin_session", "authenticated_secret_token", {
            path: "/",
            httpOnly: true,
            secure: true,
            sameSite: "strict",
            maxAge: 60 * 60 * 24 // 24 hours
        });

        return redirect("/admin/dashboard");
    }


    return redirect("/login?error=invalid_credentials");
};

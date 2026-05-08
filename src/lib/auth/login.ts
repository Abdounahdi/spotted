import { createClient } from "../supabase/client";

export async function loginWithGoogle() {
  const supabase = createClient();
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: `${process.env.VITE_APP_URL}/auth/callback`,
    },
  });

  if (error) {
    console.error(error);
  }
}

import { getAppSession } from "@/lib/auth";
import { getStorageMode } from "@/lib/store";

export async function getViewer() {
  const session = await getAppSession();
  const user = session?.user;

  return {
    session,
    actor: user
      ? {
          email: user.email,
          name: user.name
        }
      : null,
    chrome: {
      userLabel: user?.name || user?.email || "Guest session",
      modeLabel: getStorageMode() === "supabase" ? "Supabase persistence" : "Demo persistence",
      authActionHref: user ? "/api/auth/signout" : "/api/auth/signin",
      authActionLabel: user ? "Sign out" : "Sign in"
    }
  };
}

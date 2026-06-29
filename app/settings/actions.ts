"use server";

import { revalidatePath } from "next/cache";
import { buildProfileFromFormData, getProfile, saveProfile } from "@/lib/store";
import { getAppSession } from "@/lib/auth";

export async function saveProfileAction(formData: FormData) {
  const session = await getAppSession();
  const currentProfile = await getProfile(session?.user);
  const nextProfile = buildProfileFromFormData(currentProfile, formData);
  await saveProfile(nextProfile, session?.user);
  revalidatePath("/settings");
}

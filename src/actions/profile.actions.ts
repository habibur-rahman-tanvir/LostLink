"use server";

import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { passwordSchema, profileSchema } from "@/lib/validations";

export async function updateProfile(input: unknown) {
  const session = await auth();
  if (!session?.user?.id) return { error: "Please sign in again." };
  const parsed = profileSchema.safeParse(input);
  if (!parsed.success)
    return {
      error: parsed.error.issues[0]?.message ?? "Please check your profile.",
    };
  await connectDB();
  const current = await User.findById(session.user.id).select("avatar");
  if (!current) return { error: "Your account could not be found." };
  if (parsed.data.avatar && parsed.data.avatar !== current.avatar) {
    try {
      const avatar = new URL(parsed.data.avatar);
      const cloudPrefix = `/${process.env.CLOUDINARY_CLOUD_NAME}/image/upload/`;
      if (
        avatar.hostname !== "res.cloudinary.com" ||
        !avatar.pathname.startsWith(cloudPrefix) ||
        !avatar.pathname.includes(`/lostlink/users/${session.user.id}/items/`)
      )
        return { error: "Choose a profile image uploaded to your account." };
    } catch {
      return { error: "Choose a valid profile image." };
    }
  }
  await User.findByIdAndUpdate(session.user.id, parsed.data, {
    runValidators: true,
  });
  revalidatePath("/dashboard/profile");
  revalidatePath("/dashboard");
  return { success: true };
}

export async function changePassword(input: unknown) {
  const session = await auth();
  if (!session?.user?.id) return { error: "Please sign in again." };
  const parsed = passwordSchema.safeParse(input);
  if (!parsed.success)
    return {
      error:
        parsed.error.issues[0]?.message ?? "Please check the new password.",
    };
  await connectDB();
  const user = await User.findById(session.user.id).select("+password");
  if (
    !user ||
    !(await bcrypt.compare(parsed.data.currentPassword, user.password))
  )
    return { error: "Your current password is incorrect." };
  user.password = await bcrypt.hash(parsed.data.password, 12);
  await user.save();
  return { success: true };
}

"use server";

import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { registerSchema } from "@/lib/validations";

export async function registerUser(input: unknown) {
  const parsed = registerSchema.safeParse(input);
  if (!parsed.success)
    return {
      error:
        parsed.error.issues[0]?.message ?? "Check your details and try again.",
    };
  try {
    await connectDB();
    const email = parsed.data.email.toLowerCase();
    if (await User.exists({ email }))
      return { error: "An account with this email already exists." };
    const password = await bcrypt.hash(parsed.data.password, 12);
    await User.create({ name: parsed.data.name, email, password });
    return { success: true };
  } catch {
    return { error: "We couldn't create your account. Please try again." };
  }
}

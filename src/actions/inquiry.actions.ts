"use server";

import mongoose from "mongoose";
import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { connectDB } from "@/lib/db";
import { inquirySchema } from "@/lib/validations";
import Item from "@/models/Item";
import Inquiry from "@/models/Inquiry";

export async function sendInquiry(input: unknown) {
  const session = await auth();
  const senderId = session?.user?.id;
  if (!senderId) return { error: "Please sign in to contact the poster." };
  const parsed = inquirySchema.safeParse(input);
  if (!parsed.success)
    return {
      error: parsed.error.issues[0]?.message ?? "Please check your message.",
    };
  await connectDB();
  const item = await Item.findById(parsed.data.itemId).select("userId status");
  if (!item || item.status !== "active")
    return { error: "This listing is no longer accepting inquiries." };
  if (item.userId.toString() === senderId)
    return { error: "You can't send an inquiry to yourself." };
  await Inquiry.create({
    itemId: item._id,
    senderId: new mongoose.Types.ObjectId(senderId),
    receiverId: item.userId,
    message: parsed.data.message,
  });
  revalidatePath("/dashboard/inquiries");
  return { success: true };
}

export async function updateInquiryStatus(
  inquiryId: string,
  status: "read" | "closed",
) {
  const session = await auth();
  if (!session?.user?.id || !mongoose.isValidObjectId(inquiryId))
    return { error: "This inquiry isn't available to you." };
  await connectDB();
  const inquiry = await Inquiry.findOneAndUpdate(
    { _id: inquiryId, receiverId: session.user.id },
    { status },
    { new: true },
  );
  if (!inquiry)
    return { error: "Only the item owner can update this inquiry." };
  revalidatePath("/dashboard/inquiries");
  revalidatePath("/dashboard");
  return { success: true };
}

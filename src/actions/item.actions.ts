"use server";

import { revalidatePath } from "next/cache";
import mongoose from "mongoose";
import { auth } from "@/auth";
import { connectDB } from "@/lib/db";
import { deleteCloudinaryImages } from "@/lib/cloudinary";
import { itemSchema } from "@/lib/validations";
import Item from "@/models/Item";
import Inquiry from "@/models/Inquiry";

function ownsImages(
  images: { url: string; publicId: string }[],
  ownerId: string,
) {
  const prefix = `lostlink/users/${ownerId}/items/`;
  return images.every((image) => {
    if (!image.publicId.startsWith(prefix)) return false;
    try {
      const url = new URL(image.url);
      return (
        url.hostname === "res.cloudinary.com" &&
        url.pathname.includes(image.publicId)
      );
    } catch {
      return false;
    }
  });
}

async function userId() {
  const session = await auth();
  return session?.user?.id;
}

export async function createItem(input: unknown) {
  const id = await userId();
  if (!id) return { error: "Please sign in to post a listing." };
  const parsed = itemSchema.safeParse(input);
  if (!parsed.success)
    return {
      error:
        parsed.error.issues[0]?.message ?? "Please check the listing details.",
    };
  if (!ownsImages(parsed.data.images, id))
    return { error: "One or more images aren't available to this account." };
  try {
    await connectDB();
    const item = await Item.create({
      ...parsed.data,
      userId: new mongoose.Types.ObjectId(id),
    });
    revalidatePath("/");
    revalidatePath("/items");
    revalidatePath("/dashboard");
    return { success: true, id: item._id.toString() };
  } catch {
    return { error: "We couldn't save your listing. Please try again." };
  }
}

export async function updateItem(itemId: string, input: unknown) {
  const id = await userId();
  if (!id || !mongoose.isValidObjectId(itemId))
    return { error: "You don't have permission to edit this listing." };
  const parsed = itemSchema.safeParse(input);
  if (!parsed.success)
    return {
      error:
        parsed.error.issues[0]?.message ?? "Please check the listing details.",
    };
  try {
    await connectDB();
    const existing = await Item.findOne({ _id: itemId, userId: id });
    if (!existing) return { error: "This listing could not be found." };
    if (!ownsImages(parsed.data.images, id))
      return { error: "One or more images aren't available to this account." };
    const keep = new Set(parsed.data.images.map((image) => image.publicId));
    const removed = existing.images
      .filter((image) => !keep.has(image.publicId))
      .map((image) => image.publicId);
    const item = await Item.findOneAndUpdate(
      { _id: itemId, userId: id },
      parsed.data,
      { new: true, runValidators: true },
    );
    if (!item) return { error: "This listing could not be found." };
    await deleteCloudinaryImages(removed);
    revalidatePath(`/items/${itemId}`);
    revalidatePath("/items");
    revalidatePath("/dashboard/listings");
    return { success: true };
  } catch {
    return { error: "We couldn't update your listing. Please try again." };
  }
}

export async function setItemStatus(
  itemId: string,
  status: "active" | "resolved",
) {
  const id = await userId();
  if (!id || !mongoose.isValidObjectId(itemId))
    return { error: "You don't have permission to change this listing." };
  await connectDB();
  const item = await Item.findOneAndUpdate(
    { _id: itemId, userId: id },
    { status },
    { new: true },
  );
  if (!item) return { error: "This listing could not be found." };
  revalidatePath(`/items/${itemId}`);
  revalidatePath("/items");
  revalidatePath("/dashboard");
  revalidatePath("/dashboard/listings");
  return { success: true };
}

export async function deleteItem(itemId: string) {
  const id = await userId();
  if (!id || !mongoose.isValidObjectId(itemId))
    return { error: "You don't have permission to delete this listing." };
  await connectDB();
  const item = await Item.findOneAndDelete({ _id: itemId, userId: id });
  if (!item) return { error: "This listing could not be found." };
  await Inquiry.deleteMany({ itemId: item._id });
  await deleteCloudinaryImages(
    item.images
      .filter((image) =>
        image.publicId.startsWith(`lostlink/users/${id}/items/`),
      )
      .map((image) => image.publicId),
  );
  revalidatePath("/items");
  revalidatePath("/dashboard");
  revalidatePath("/dashboard/listings");
  return { success: true };
}

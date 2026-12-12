import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { configureCloudinary } from "@/lib/cloudinary";
import { MAX_IMAGE_BYTES } from "@/lib/constants";

export const runtime = "nodejs";
export async function GET() {
  const session = await auth();
  if (!session?.user?.id)
    return NextResponse.json(
      { error: "Sign in to upload images." },
      { status: 401 },
    );
  try {
    const cloudinary = configureCloudinary();
    const timestamp = Math.round(Date.now() / 1000);
    const folder = `lostlink/users/${session.user.id}/items`;
    const allowedFormats = "jpg,png,webp,avif";
    const signature = cloudinary.utils.api_sign_request(
      { allowed_formats: allowedFormats, folder, timestamp },
      process.env.CLOUDINARY_API_SECRET!,
    );
    return NextResponse.json({
      timestamp,
      folder,
      signature,
      allowedFormats,
      apiKey: process.env.CLOUDINARY_API_KEY,
      cloudName: process.env.CLOUDINARY_CLOUD_NAME,
      maxBytes: MAX_IMAGE_BYTES,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Cloudinary is not configured.";
    return NextResponse.json({ error: message }, { status: 503 });
  }
}

import "server-only";

import { v2 as cloudinary } from "cloudinary";

export function cloudinaryReady() {
  return Boolean(
    process.env.CLOUDINARY_CLOUD_NAME &&
    process.env.CLOUDINARY_API_KEY &&
    process.env.CLOUDINARY_API_SECRET,
  );
}

export function configureCloudinary() {
  if (!cloudinaryReady())
    throw new Error(
      "Image uploads need Cloudinary credentials. Add them to .env.local.",
    );

  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
  });

  return cloudinary;
}

export async function deleteCloudinaryImages(publicIds: string[]) {
  if (!publicIds.length || !cloudinaryReady()) return;

  const client = configureCloudinary();

  await Promise.all(
    publicIds.map((publicId) =>
      client.uploader.destroy(publicId).catch(() => null),
    ),
  );
}

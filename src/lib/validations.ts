import { z } from "zod";
import { CATEGORIES, MAX_IMAGES } from "@/lib/constants";

const imageSchema = z.object({
  url: z.string().url().max(2048),
  publicId: z.string().min(1).max(200),
});

export const itemSchema = z.object({
  title: z.string().trim().min(3, "Use at least 3 characters.").max(100),
  description: z
    .string()
    .trim()
    .min(10, "Add a little more detail (at least 10 characters).")
    .max(3000),
  type: z.enum(["lost", "found"]),
  category: z.enum(CATEGORIES),
  location: z.object({
    city: z.string().trim().min(2).max(100),
    area: z.string().trim().min(2).max(150),
    details: z.string().trim().max(500).default(""),
  }),
  dateOccurred: z.coerce
    .date()
    .max(new Date(), "Date cannot be in the future."),
  images: z.array(imageSchema).max(MAX_IMAGES),
});

export const registerSchema = z
  .object({
    name: z.string().trim().min(2).max(80),
    email: z.string().trim().email().max(254),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters.")
      .max(72),
    confirmPassword: z.string(),
    terms: z.literal(true, { error: "Please accept the terms to continue." }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

export const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(1),
});

export const inquirySchema = z.object({
  itemId: z.string().regex(/^[a-f\d]{24}$/i),
  message: z.string().trim().min(10).max(1500),
});

export const profileSchema = z.object({
  name: z.string().trim().min(2).max(80),
  avatar: z.string().url().max(2048).or(z.literal("")),
});

export const passwordSchema = z
  .object({
    currentPassword: z.string().min(1),
    password: z.string().min(8).max(72),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

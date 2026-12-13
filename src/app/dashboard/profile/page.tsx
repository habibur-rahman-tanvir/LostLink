import type { Metadata } from "next";
import { requireUser } from "@/lib/auth-helpers";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { ProfileForm } from "@/components/forms/profile-form";
export const metadata: Metadata = { title: "Your profile" };
export default async function ProfilePage() {
  const sessionUser = await requireUser();
  await connectDB();
  const user = await User.findById(sessionUser.id)
    .select("name email avatar createdAt")
    .lean();
  if (!user) return <p>Your account could not be found.</p>;
  return (
    <>
      <div className="mb-[26px] flex items-center justify-between gap-[15px] [&_h1]:m-0 [&_h1]:text-[27px] [&_h1]:font-bold [&_h1]:tracking-[-0.05em] [&_p]:mt-[7px] [&_p]:mb-0 [&_p]:text-xs [&_p]:text-muted max-[720px]:flex-col max-[720px]:items-start">
        <div>
          <span className="inline-flex items-center gap-[9px] text-[11px] font-[750] uppercase tracking-[0.14em] text-accent">Your account</span>
          <h1 className="!mt-2">Profile & settings</h1>
          <p>Manage your details and keep your account secure.</p>
        </div>
      </div>
      <ProfileForm
        initialName={user.name}
        initialAvatar={user.avatar ?? ""}
        createdAt={user.createdAt.toISOString()}
      />
    </>
  );
}

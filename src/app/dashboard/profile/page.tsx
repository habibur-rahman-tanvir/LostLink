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
      <div className="dash-heading">
        <div>
          <span className="eyebrow">Your account</span>
          <h1 style={{ marginTop: 8 }}>Profile & settings</h1>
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

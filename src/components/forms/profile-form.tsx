"use client";
import { useState } from "react";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { changePassword, updateProfile } from "@/actions/profile.actions";
import {
  ImageUploader,
  type UploadedImage,
} from "@/components/forms/image-uploader";
import { passwordSchema, profileSchema } from "@/lib/validations";
import type { z } from "zod";
type Profile = z.infer<typeof profileSchema>;
type Password = z.infer<typeof passwordSchema>;
export function ProfileForm({
  initialName,
  initialAvatar,
  createdAt,
}: {
  initialName: string;
  initialAvatar: string;
  createdAt: string;
}) {
  const [images, setImages] = useState<UploadedImage[]>([]);
  const [removeAvatar, setRemoveAvatar] = useState(false);
  const [profileBusy, setProfileBusy] = useState(false);
  const [passwordBusy, setPasswordBusy] = useState(false);
  const profile = useForm<Profile>({
    resolver: zodResolver(profileSchema),
    defaultValues: { name: initialName, avatar: initialAvatar },
  });
  const password = useForm<Password>({ resolver: zodResolver(passwordSchema) });
  async function saveProfile(values: Profile) {
    setProfileBusy(true);
    const result = await updateProfile({
      ...values,
      avatar: images[0]?.url ?? (removeAvatar ? "" : initialAvatar),
    });
    setProfileBusy(false);
    if (result.error) toast.error(result.error);
    else toast.success("Profile updated.");
  }
  async function savePassword(values: Password) {
    setPasswordBusy(true);
    const result = await changePassword(values);
    setPasswordBusy(false);
    if (result.error) toast.error(result.error);
    else {
      toast.success("Password changed.");
      password.reset();
    }
  }
  return (
    <>
      <div className="profile-grid">
        <form
          className="dashboard-panel"
          onSubmit={profile.handleSubmit(saveProfile)}
          style={{ marginTop: 0 }}
        >
          <h2>Profile details</h2>
          <p className="form-note" style={{ margin: "7px 0 18px" }}>
            How you appear to the LostLink community.
          </p>
          <div className="field">
            <label>
              Profile image <span className="form-note">(optional)</span>
            </label>
            {initialAvatar && !removeAvatar && images.length === 0 && (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  marginBottom: 10,
                }}
              >
                <Image
                  src={initialAvatar}
                  alt="Current profile photo"
                  width={54}
                  height={54}
                  style={{ objectFit: "cover", borderRadius: "50%" }}
                />
                <button
                  type="button"
                  className="button button-quiet button-small"
                  onClick={() => setRemoveAvatar(true)}
                >
                  Remove photo
                </button>
              </div>
            )}
            <ImageUploader
              value={images}
              onChange={(next) => {
                setImages(next);
                if (next.length) setRemoveAvatar(false);
              }}
              maxImages={1}
            />
          </div>
          <input type="hidden" {...profile.register("avatar")} />
          <div className="field">
            <label htmlFor="name">Full name</label>
            <input id="name" {...profile.register("name")} />
            {profile.formState.errors.name && (
              <small className="error-text">
                {profile.formState.errors.name.message}
              </small>
            )}
          </div>
          <div className="field">
            <label>Email address</label>
            <input value={"Your account email is private"} disabled />
          </div>
          <button className="button button-primary" disabled={profileBusy}>
            {profileBusy ? "Saving…" : "Save profile"}
          </button>
        </form>
        <div>
          <form
            className="dashboard-panel"
            onSubmit={password.handleSubmit(savePassword)}
            style={{ marginTop: 0 }}
          >
            <h2>Change password</h2>
            <p className="form-note" style={{ margin: "7px 0 18px" }}>
              Choose a strong password you don’t use elsewhere.
            </p>
            <div className="field">
              <label htmlFor="currentPassword">Current password</label>
              <input
                type="password"
                id="currentPassword"
                autoComplete="current-password"
                {...password.register("currentPassword")}
              />
              {password.formState.errors.currentPassword && (
                <small className="error-text">
                  {password.formState.errors.currentPassword.message}
                </small>
              )}
            </div>
            <div className="field">
              <label htmlFor="newPassword">New password</label>
              <input
                type="password"
                id="newPassword"
                autoComplete="new-password"
                {...password.register("password")}
              />
              {password.formState.errors.password && (
                <small className="error-text">
                  {password.formState.errors.password.message}
                </small>
              )}
            </div>
            <div className="field">
              <label htmlFor="confirmNew">Confirm new password</label>
              <input
                type="password"
                id="confirmNew"
                autoComplete="new-password"
                {...password.register("confirmPassword")}
              />
              {password.formState.errors.confirmPassword && (
                <small className="error-text">
                  {password.formState.errors.confirmPassword.message}
                </small>
              )}
            </div>
            <button className="button button-secondary" disabled={passwordBusy}>
              {passwordBusy ? "Updating…" : "Update password"}
            </button>
          </form>
          <div className="dashboard-panel">
            <h2>Account created</h2>
            <p className="form-note" style={{ marginTop: 8 }}>
              {new Date(createdAt).toLocaleDateString(undefined, {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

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
      <div className="grid grid-cols-2 gap-4 max-[720px]:grid-cols-1">
        <form
          className="mt-0 rounded-[13px] border border-line bg-surface p-[19px] [&_h2]:m-0 [&_h2]:text-[15px] [&_h2]:font-bold max-[720px]:p-[15px]"
          onSubmit={profile.handleSubmit(saveProfile)}
        >
          <h2>Profile details</h2>
          <p className="mt-[7px] mb-[18px] text-[11px] leading-[1.6] text-muted">
            How you appear to the LostLink community.
          </p>
          <div className="mb-[15px] grid gap-[7px] [&_label]:text-[11px] [&_label]:font-[650] [&_input]:min-h-[42px] [&_input]:w-full [&_input]:rounded-lg [&_input]:border [&_input]:border-line [&_input]:bg-bg [&_input]:px-3 [&_input]:py-[10px] [&_input]:text-xs [&_input]:text-ink [&_input]:outline-none [&_input:focus]:border-[#73a995] [&_input:focus]:shadow-[0_0_0_3px_#73a99520] [&_select]:min-h-[42px] [&_select]:w-full [&_select]:rounded-lg [&_select]:border [&_select]:border-line [&_select]:bg-bg [&_select]:px-3 [&_select]:py-[10px] [&_select]:text-xs [&_select]:text-ink [&_select]:outline-none [&_select:focus]:border-[#73a995] [&_select:focus]:shadow-[0_0_0_3px_#73a99520] [&_textarea]:min-h-[112px] [&_textarea]:w-full [&_textarea]:resize-y [&_textarea]:rounded-lg [&_textarea]:border [&_textarea]:border-line [&_textarea]:bg-bg [&_textarea]:px-3 [&_textarea]:py-[10px] [&_textarea]:text-xs [&_textarea]:text-ink [&_textarea]:outline-none [&_textarea:focus]:border-[#73a995] [&_textarea:focus]:shadow-[0_0_0_3px_#73a99520]">
            <label>
              Profile image <span className="text-[11px] leading-[1.6] text-muted">(optional)</span>
            </label>
            {initialAvatar && !removeAvatar && images.length === 0 && (
              <div className="mb-[10px] flex items-center gap-3">
                <Image
                  src={initialAvatar}
                  alt="Current profile photo"
                  width={54}
                  height={54}
                  className="rounded-full object-cover"
                />
                <button
                  type="button"
                  className="inline-flex cursor-pointer items-center justify-center gap-[9px] rounded-[9px] border border-line px-3 text-xs font-[650] transition-[transform,background,border-color] duration-[180ms] hover:-translate-y-px border-transparent bg-transparent text-muted min-h-9 px-3 text-xs"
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
          <div className="mb-[15px] grid gap-[7px] [&_label]:text-[11px] [&_label]:font-[650] [&_input]:min-h-[42px] [&_input]:w-full [&_input]:rounded-lg [&_input]:border [&_input]:border-line [&_input]:bg-bg [&_input]:px-3 [&_input]:py-[10px] [&_input]:text-xs [&_input]:text-ink [&_input]:outline-none [&_input:focus]:border-[#73a995] [&_input:focus]:shadow-[0_0_0_3px_#73a99520] [&_select]:min-h-[42px] [&_select]:w-full [&_select]:rounded-lg [&_select]:border [&_select]:border-line [&_select]:bg-bg [&_select]:px-3 [&_select]:py-[10px] [&_select]:text-xs [&_select]:text-ink [&_select]:outline-none [&_select:focus]:border-[#73a995] [&_select:focus]:shadow-[0_0_0_3px_#73a99520] [&_textarea]:min-h-[112px] [&_textarea]:w-full [&_textarea]:resize-y [&_textarea]:rounded-lg [&_textarea]:border [&_textarea]:border-line [&_textarea]:bg-bg [&_textarea]:px-3 [&_textarea]:py-[10px] [&_textarea]:text-xs [&_textarea]:text-ink [&_textarea]:outline-none [&_textarea:focus]:border-[#73a995] [&_textarea:focus]:shadow-[0_0_0_3px_#73a99520]">
            <label htmlFor="name">Full name</label>
            <input id="name" {...profile.register("name")} />
            {profile.formState.errors.name && (
              <small className="text-[11px] text-[#bd573d]">
                {profile.formState.errors.name.message}
              </small>
            )}
          </div>
          <div className="mb-[15px] grid gap-[7px] [&_label]:text-[11px] [&_label]:font-[650] [&_input]:min-h-[42px] [&_input]:w-full [&_input]:rounded-lg [&_input]:border [&_input]:border-line [&_input]:bg-bg [&_input]:px-3 [&_input]:py-[10px] [&_input]:text-xs [&_input]:text-ink [&_input]:outline-none [&_input:focus]:border-[#73a995] [&_input:focus]:shadow-[0_0_0_3px_#73a99520] [&_select]:min-h-[42px] [&_select]:w-full [&_select]:rounded-lg [&_select]:border [&_select]:border-line [&_select]:bg-bg [&_select]:px-3 [&_select]:py-[10px] [&_select]:text-xs [&_select]:text-ink [&_select]:outline-none [&_select:focus]:border-[#73a995] [&_select:focus]:shadow-[0_0_0_3px_#73a99520] [&_textarea]:min-h-[112px] [&_textarea]:w-full [&_textarea]:resize-y [&_textarea]:rounded-lg [&_textarea]:border [&_textarea]:border-line [&_textarea]:bg-bg [&_textarea]:px-3 [&_textarea]:py-[10px] [&_textarea]:text-xs [&_textarea]:text-ink [&_textarea]:outline-none [&_textarea:focus]:border-[#73a995] [&_textarea:focus]:shadow-[0_0_0_3px_#73a99520]">
            <label>Email address</label>
            <input value={"Your account email is private"} disabled />
          </div>
          <button className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-[9px] rounded-[9px] border border-line px-[17px] text-[13px] font-[650] transition-[transform,background,border-color] duration-[180ms] hover:-translate-y-px border-[#286b5d] bg-[#286b5d] text-white hover:bg-[#1e544a]" disabled={profileBusy}>
            {profileBusy ? "Saving…" : "Save profile"}
          </button>
        </form>
        <div>
          <form
            className="mt-0 rounded-[13px] border border-line bg-surface p-[19px] [&_h2]:m-0 [&_h2]:text-[15px] [&_h2]:font-bold max-[720px]:p-[15px]"
            onSubmit={password.handleSubmit(savePassword)}
          >
            <h2>Change password</h2>
            <p className="mt-[7px] mb-[18px] text-[11px] leading-[1.6] text-muted">
              Choose a strong password you don’t use elsewhere.
            </p>
            <div className="mb-[15px] grid gap-[7px] [&_label]:text-[11px] [&_label]:font-[650] [&_input]:min-h-[42px] [&_input]:w-full [&_input]:rounded-lg [&_input]:border [&_input]:border-line [&_input]:bg-bg [&_input]:px-3 [&_input]:py-[10px] [&_input]:text-xs [&_input]:text-ink [&_input]:outline-none [&_input:focus]:border-[#73a995] [&_input:focus]:shadow-[0_0_0_3px_#73a99520] [&_select]:min-h-[42px] [&_select]:w-full [&_select]:rounded-lg [&_select]:border [&_select]:border-line [&_select]:bg-bg [&_select]:px-3 [&_select]:py-[10px] [&_select]:text-xs [&_select]:text-ink [&_select]:outline-none [&_select:focus]:border-[#73a995] [&_select:focus]:shadow-[0_0_0_3px_#73a99520] [&_textarea]:min-h-[112px] [&_textarea]:w-full [&_textarea]:resize-y [&_textarea]:rounded-lg [&_textarea]:border [&_textarea]:border-line [&_textarea]:bg-bg [&_textarea]:px-3 [&_textarea]:py-[10px] [&_textarea]:text-xs [&_textarea]:text-ink [&_textarea]:outline-none [&_textarea:focus]:border-[#73a995] [&_textarea:focus]:shadow-[0_0_0_3px_#73a99520]">
              <label htmlFor="currentPassword">Current password</label>
              <input
                type="password"
                id="currentPassword"
                autoComplete="current-password"
                {...password.register("currentPassword")}
              />
              {password.formState.errors.currentPassword && (
                <small className="text-[11px] text-[#bd573d]">
                  {password.formState.errors.currentPassword.message}
                </small>
              )}
            </div>
            <div className="mb-[15px] grid gap-[7px] [&_label]:text-[11px] [&_label]:font-[650] [&_input]:min-h-[42px] [&_input]:w-full [&_input]:rounded-lg [&_input]:border [&_input]:border-line [&_input]:bg-bg [&_input]:px-3 [&_input]:py-[10px] [&_input]:text-xs [&_input]:text-ink [&_input]:outline-none [&_input:focus]:border-[#73a995] [&_input:focus]:shadow-[0_0_0_3px_#73a99520] [&_select]:min-h-[42px] [&_select]:w-full [&_select]:rounded-lg [&_select]:border [&_select]:border-line [&_select]:bg-bg [&_select]:px-3 [&_select]:py-[10px] [&_select]:text-xs [&_select]:text-ink [&_select]:outline-none [&_select:focus]:border-[#73a995] [&_select:focus]:shadow-[0_0_0_3px_#73a99520] [&_textarea]:min-h-[112px] [&_textarea]:w-full [&_textarea]:resize-y [&_textarea]:rounded-lg [&_textarea]:border [&_textarea]:border-line [&_textarea]:bg-bg [&_textarea]:px-3 [&_textarea]:py-[10px] [&_textarea]:text-xs [&_textarea]:text-ink [&_textarea]:outline-none [&_textarea:focus]:border-[#73a995] [&_textarea:focus]:shadow-[0_0_0_3px_#73a99520]">
              <label htmlFor="newPassword">New password</label>
              <input
                type="password"
                id="newPassword"
                autoComplete="new-password"
                {...password.register("password")}
              />
              {password.formState.errors.password && (
                <small className="text-[11px] text-[#bd573d]">
                  {password.formState.errors.password.message}
                </small>
              )}
            </div>
            <div className="mb-[15px] grid gap-[7px] [&_label]:text-[11px] [&_label]:font-[650] [&_input]:min-h-[42px] [&_input]:w-full [&_input]:rounded-lg [&_input]:border [&_input]:border-line [&_input]:bg-bg [&_input]:px-3 [&_input]:py-[10px] [&_input]:text-xs [&_input]:text-ink [&_input]:outline-none [&_input:focus]:border-[#73a995] [&_input:focus]:shadow-[0_0_0_3px_#73a99520] [&_select]:min-h-[42px] [&_select]:w-full [&_select]:rounded-lg [&_select]:border [&_select]:border-line [&_select]:bg-bg [&_select]:px-3 [&_select]:py-[10px] [&_select]:text-xs [&_select]:text-ink [&_select]:outline-none [&_select:focus]:border-[#73a995] [&_select:focus]:shadow-[0_0_0_3px_#73a99520] [&_textarea]:min-h-[112px] [&_textarea]:w-full [&_textarea]:resize-y [&_textarea]:rounded-lg [&_textarea]:border [&_textarea]:border-line [&_textarea]:bg-bg [&_textarea]:px-3 [&_textarea]:py-[10px] [&_textarea]:text-xs [&_textarea]:text-ink [&_textarea]:outline-none [&_textarea:focus]:border-[#73a995] [&_textarea:focus]:shadow-[0_0_0_3px_#73a99520]">
              <label htmlFor="confirmNew">Confirm new password</label>
              <input
                type="password"
                id="confirmNew"
                autoComplete="new-password"
                {...password.register("confirmPassword")}
              />
              {password.formState.errors.confirmPassword && (
                <small className="text-[11px] text-[#bd573d]">
                  {password.formState.errors.confirmPassword.message}
                </small>
              )}
            </div>
            <button className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-[9px] rounded-[9px] border border-line px-[17px] text-[13px] font-[650] transition-[transform,background,border-color] duration-[180ms] hover:-translate-y-px bg-surface text-ink" disabled={passwordBusy}>
              {passwordBusy ? "Updating…" : "Update password"}
            </button>
          </form>
          <div className="mt-[23px] rounded-[13px] border border-line bg-surface p-[19px] [&_h2]:m-0 [&_h2]:text-[15px] [&_h2]:font-bold max-[720px]:p-[15px]">
            <h2>Account created</h2>
            <p className="mt-2 mb-[1em] text-[11px] leading-[1.6] text-muted">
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

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { requireUser } from "@/lib/auth-helpers";
import { ItemForm } from "@/components/forms/item-form";
export const metadata: Metadata = { title: "Create a listing" };
export default async function CreateListingPage() {
  await requireUser();
  return (
    <>
      <div className="mb-4.75">
        <Link
          href="/dashboard/listings"
          className="text-[11px] leading-[1.6] text-muted"
        >
          <ArrowLeft size={13} className="mr-1.25 align-[-2px]" />
          Back to listings
        </Link>
      </div>

      <div className="mb-6.5 flex items-center justify-between gap-3.75 [&_h1]:m-0 [&_h1]:text-[27px] [&_h1]:font-bold [&_h1]:tracking-tighter [&_p]:mt-1.75 [&_p]:mb-0 [&_p]:text-xs [&_p]:text-muted max-[720px]:flex-col max-[720px]:items-start">
        <div>
          <span className="inline-flex items-center gap-2.25 text-[11px] font-[750] uppercase tracking-[0.14em] text-accent">
            Help it find its way
          </span>
          <h1 className="mt-2!">Post a listing</h1>
          <p>A few helpful details can make all the difference.</p>
        </div>
      </div>

      <ItemForm />
    </>
  );
}

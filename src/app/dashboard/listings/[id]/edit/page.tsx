import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { requireUser } from "@/lib/auth-helpers";
import { connectDB } from "@/lib/db";
import Item from "@/models/Item";
import { ItemForm } from "@/components/forms/item-form";

export const metadata: Metadata = { title: "Edit listing" };

export default async function EditListingPage({
  params,
}: PageProps<"/dashboard/listings/[id]/edit">) {
  const user = await requireUser();
  const { id } = await params;

  if (!/^[a-f\d]{24}$/i.test(id)) notFound();

  await connectDB();

  const item = await Item.findOne({ _id: id, userId: user.id }).lean();
  if (!item) notFound();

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
            Make an update
          </span>
          <h1 className="mt-2!">Edit listing</h1>
          <p>Keep the details clear and current.</p>
        </div>
      </div>

      <ItemForm
        itemId={id}
        initial={{
          title: item.title,
          description: item.description,
          type: item.type,
          category: item.category,
          location: item.location ?? { city: "", area: "", details: "" },
          dateOccurred: item.dateOccurred.toISOString().slice(0, 10),
          images: item.images,
        }}
      />
    </>
  );
}

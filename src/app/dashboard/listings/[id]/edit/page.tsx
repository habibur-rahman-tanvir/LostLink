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
}: {
  params: Promise<{ id: string }>;
}) {
  const user = await requireUser();
  const { id } = await params;
  if (!/^[a-f\d]{24}$/i.test(id)) notFound();
  await connectDB();
  const item = await Item.findOne({ _id: id, userId: user.id }).lean();
  if (!item) notFound();
  return (
    <>
      <div style={{ marginBottom: 19 }}>
        <Link href="/dashboard/listings" className="form-note">
          <ArrowLeft
            size={13}
            style={{ verticalAlign: "-2px", marginRight: 5 }}
          />
          Back to listings
        </Link>
      </div>
      <div className="dash-heading">
        <div>
          <span className="eyebrow">Make an update</span>
          <h1 style={{ marginTop: 8 }}>Edit listing</h1>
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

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
          <span className="eyebrow">Help it find its way</span>
          <h1 style={{ marginTop: 8 }}>Post a listing</h1>
          <p>A few helpful details can make all the difference.</p>
        </div>
      </div>
      <ItemForm />
    </>
  );
}

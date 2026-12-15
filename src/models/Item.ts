import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const ImageSchema = new Schema(
  {
    url: { type: String, required: true },
    publicId: { type: String, required: true },
  },
  { _id: false },
);

const ItemSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
      maxlength: 100,
    },
    description: {
      type: String,
      required: true,
      trim: true,
      minlength: 10,
      maxlength: 3000,
    },
    type: {
      type: String,
      enum: ["lost", "found"],
      required: true,
      index: true,
    },
    category: {
      type: String,
      enum: [
        "Electronics",
        "Documents",
        "Wallets",
        "Bags",
        "Clothing",
        "Keys",
        "Accessories",
        "Books",
        "Pets",
        "Other",
      ],
      required: true,
      index: true,
    },
    images: { type: [ImageSchema], default: [] },
    location: {
      city: { type: String, required: true, trim: true, maxlength: 100 },
      area: { type: String, required: true, trim: true, maxlength: 150 },
      details: { type: String, default: "", trim: true, maxlength: 500 },
    },
    dateOccurred: { type: Date, required: true },
    status: {
      type: String,
      enum: ["active", "resolved"],
      default: "active",
      index: true,
    },
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
  },
  { timestamps: true },
);

ItemSchema.index({ createdAt: -1 });
ItemSchema.index({ type: 1, category: 1, status: 1, "location.city": 1 });
ItemSchema.index({
  title: "text",
  description: "text",
  "location.city": "text",
  "location.area": "text",
});

export type ItemDocument = InferSchemaType<typeof ItemSchema> & {
  _id: mongoose.Types.ObjectId;
};

const Item =
  (mongoose.models.Item as Model<ItemDocument> | undefined) ||
  mongoose.model<ItemDocument>("Item", ItemSchema);

export default Item;

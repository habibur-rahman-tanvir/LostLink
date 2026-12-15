import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const InquirySchema = new Schema(
  {
    itemId: {
      type: Schema.Types.ObjectId,
      ref: "Item",
      required: true,
      index: true,
    },
    senderId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    receiverId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    message: {
      type: String,
      required: true,
      trim: true,
      minlength: 10,
      maxlength: 1500,
    },
    status: {
      type: String,
      enum: ["pending", "read", "closed"],
      default: "pending",
      index: true,
    },
  },
  { timestamps: true },
);

InquirySchema.index({ receiverId: 1, createdAt: -1 });
InquirySchema.index({ senderId: 1, createdAt: -1 });

export type InquiryDocument = InferSchemaType<typeof InquirySchema> & {
  _id: mongoose.Types.ObjectId;
};

const Inquiry =
  (mongoose.models.Inquiry as Model<InquiryDocument> | undefined) ||
  mongoose.model<InquiryDocument>("Inquiry", InquirySchema);

export default Inquiry;

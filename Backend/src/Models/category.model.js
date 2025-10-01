import mongoose, { Schema } from "mongoose";

const CategorySchema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true, // fast lookup for user's categories
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    image: {
      type: Schema.Types.ObjectId,
      ref: "Upload", // optional thumbnail for the category (premium)
    },
    sortOrder: {
      type: Number,
      default: 0, // custom order for categories
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

/**
 * Virtual populate: links belonging to this category
 * Only premium users will use this
 */
CategorySchema.virtual("links", {
  ref: "Link",
  localField: "_id",
  foreignField: "category",
  justOne: false,
});

export const Category = mongoose.model("Category", CategorySchema);

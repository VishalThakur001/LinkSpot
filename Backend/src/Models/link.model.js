import mongoose, { Schema } from "mongoose";

const LinkSchema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId, 
      ref: "User", // Owner of the link
      required: true,
      index: true, 
    },
    category: {
      type: Schema.Types.ObjectId,
      ref: "Category", // Optional: only for premium users
      default: null,
      index: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    url: {
      type: String,
      required: true,
      validate: {
        validator: function (v) {
          // Basic URL validation regex
          return /^(https?:\/\/)?([\w-]+(\.[\w-]+)+)(\/[\w-.,@?^=%&:/~+#]*)?$/.test(v);
        },
        message: props => `${props.value} is not a valid URL!`,
      },
    },
    scheduleAt: {
      type: Date, // optional: schedule to activate link
    },
    expiresAt: {
      type: Date, // optional: auto-expire link after this date
    },
    ctaType: {
      type: String,
      enum: ["button", "link", "subscribe", "none"],
      default: "link",
    },
    sortOrder: {
      type: Number,
      default: 0, // custom order for user-defined sorting
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    image: {
      type: Schema.Types.ObjectId,
      ref: "Upload", // optional thumbnail (premium feature)
    },
    embed: {
      provider: {
        type: String,
        enum: ["youtube", "instagram", "twitter", "facebook"],
        default: null,
      },
      embedId: {
        type: String, // e.g. YouTube video ID, Instagram post ID
      },
    },
  },
  {
    timestamps: true,
  }
);

// Compound index: optimize queries by user + schedule
LinkSchema.index({ user: 1, scheduleAt: 1 });

export const Link = mongoose.model("Link", LinkSchema);

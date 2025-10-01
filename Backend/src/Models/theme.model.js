import mongoose, { Schema } from "mongoose";

const ThemeSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    slug: {
      type: String,
      unique: true,
      trim: true,
      lowercase: true
    },
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      default: null // null = default theme
    },
    isCustom: {
      type: Boolean,
      default: false // true if created/modified by user
    },

    // Colors
    colors: {
      background: { type: String, default: "#ffffff" },
      text: { type: String, default: "#000000" },
      accent: { type: String, default: "#ff0000" },
      button: { type: String, default: "#007bff" },
      buttonText: { type: String, default: "#ffffff" } // text color for buttons
    },

    // Fonts
    font: {
      family: { type: String, default: "Arial, sans-serif" },
      size: { type: String, default: "16px" },
      weight: { type: String, default: "400" } // normal, bold, etc.
    },

    // Layout / style options
    layout: {
      type: String,
      enum: ["list", "grid", "stacked"],
      default: "list"
    },
    spacing: { type: Number, default: 10 }, // px between links
    borderRadius: { type: Number, default: 8 }, // px for buttons/containers
    textAlign: { type: String, enum: ["left", "center", "right"], default: "center" },

    // Background media
    backgroundImage: { type: String }, // URL (Cloudinary/S3)
    backgroundVideo: { type: String }, // optional
    animatedBackground: { type: Boolean, default: false }, // premium only

    // Advanced features
    premiumOnly: { type: Boolean, default: false }, // for features restricted to premium
    isActive: { type: Boolean, default: true },

    // Optional metadata
    description: { type: String }, // short description of theme
    themeCode: { type: String } // JSON/stringified config for sharing/cloning
  },
  { timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } }
);

// Index for fast slug lookup
ThemeSchema.index({ slug: 1 }, { unique: true });

// Virtual populate: fetch links using this theme
ThemeSchema.virtual("links", {
  ref: "Link",
  localField: "_id",
  foreignField: "theme",
  justOne: false
});

export const Theme = mongoose.model("Theme", ThemeSchema);

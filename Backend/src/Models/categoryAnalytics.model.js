import mongoose, { Schema } from "mongoose";

const CategoryAnalyticsSchema = new Schema(
  {
    category: {
      type: Schema.Types.ObjectId,
      ref: "Category",
      required: true,
      index: true
    },
    date: {
      type: Date, 
      equired: true,
      index: true
    },
    clicks: {
      type: Number,
      default: 0
    },
    uniqueVisitors: {
      type: Number,
      default: 0 
    },

    // top links in category
    topLinks: [
      {
        link: {
          type: Schema.Types.ObjectId,
          ref: "Link",
          required: true
        },
        clicks: {
          type: Number,
          default: 0
        },
        uniqueVisitors: {
          type: Number, 
          default: 0
        }
      }
    ]
  },
  { timestamps: false }
);

// Unique per category per day
CategoryAnalyticsSchema.index({ category: 1, date: 1 }, { unique: true });

const CategoryAnalytics = mongoose.model("CategoryAnalytics", CategoryAnalyticsSchema);
export default CategoryAnalytics;

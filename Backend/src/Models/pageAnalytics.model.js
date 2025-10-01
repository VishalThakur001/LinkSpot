import mongoose, { Schema } from "mongoose";

const PageAnalyticsSchema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User", required: true,
      index: true
    },
    date: {
      type: Date,
      required: true,
      index: true
    }, // midnight UTC
    views: {
      type: Number,
      default: 0
    },
    clicks: {
      type: Number,
      default: 0
    },

    // Optional: unique visitors per day
    uniqueVisitors: {
      type: Number,
      default: 0
    },

    // Aggregated category stats for user
    categoryStats: [
      {
        category: {
          type: Schema.Types.ObjectId,
          ref: "Category",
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
    ],

    // Aggregated link stats for user
    linkStats: [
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

// Unique per user per day
PageAnalyticsSchema.index({ user: 1, date: 1 }, { unique: true });

// Index inside arrays for fast queries
PageAnalyticsSchema.index({ "categoryStats.category": 1 });
PageAnalyticsSchema.index({ "linkStats.link": 1 });

export const PageAnalytics = mongoose.model("PageAnalytics", PageAnalyticsSchema);

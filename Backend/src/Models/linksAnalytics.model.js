import mongoose, { Schema } from "mongoose";

const LinkAnalyticsSchema = new Schema(
  {
    link: {
        type: Schema.Types.ObjectId,
        ref: "Link",
        required: true,
        index: true
    },
    date: {
        type: Date,
        required: true, index: true
    },
    views: {
        type: Number,
        default: 0
    },
    clicks: {
        type: Number,
        default: 0
    },
    uniqueVisitors: {
        type: Number,
        default: 0
    }
  },
  { timestamps: false }
);

// Unique per link per day
LinkAnalyticsSchema.index({ link: 1, date: 1 }, { unique: true });

const LinkAnalytics = mongoose.model("LinkAnalytics", LinkAnalyticsSchema);
export default LinkAnalytics;

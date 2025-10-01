import mongoose, { Schema } from "mongoose";

const SubscriptionSchema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    },
    planId: {
      type: String,
      required: true, // your internal plan ID or Razorpay plan ID
    },
    razorpaySubscriptionId: {
      type: String,
      required: true, // Razorpay subscription ID
    },
    razorpayCustomerId: {
      type: String, // Razorpay customer ID
    },
    status: {
      type: String,
      enum: ["active", "paused", "cancelled", "created"],
      default: "created"
    },
    startDate: {
      type: Date,
      default: Date.now
    },
    currentPeriodStart: {
      type: Date
    },
    currentPeriodEnd: {
      type: Date
    },
    // Billing counts
    totalCount: {
      type: Number,
      default: 0 // total billing cycles
    },
    paidCount: {
      type: Number,
      default: 0 // times successfully paid
    },
    // Optional: add auto-renewal and trial info if needed
    autoRenew: {
      type: Boolean,
      default: true
    },
    trialEndsAt: {
      type: Date,
      default: null
    }
  },
  {
    timestamps: true
  }
);

// Index on user for fast lookup
SubscriptionSchema.index({ user: 1 });

// Optional: compound index for Razorpay subscription queries
SubscriptionSchema.index({ razorpaySubscriptionId: 1, status: 1 });

const Subscription = mongoose.model("Subscription", SubscriptionSchema);
export default Subscription;

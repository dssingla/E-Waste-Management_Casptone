const mongoose = require("mongoose");

const pickupSchema = new mongoose.Schema(
  {
    // =====================================================
    // PICKUP IDENTIFICATION
    // =====================================================

    pickupId: {
      type: String,
      unique: true,
      index: true,
      required: true,
      trim: true,
    },

    // =====================================================
    // USER WHO REQUESTED THE PICKUP
    // =====================================================

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    // =====================================================
    // E-WASTE INFORMATION
    // =====================================================

    item: {
      type: String,
      required: true,
      trim: true,
      maxlength: 150,
    },

    category: {
      type: String,
      required: true,
      enum: [
        "Laptop",
        "Mobile",
        "Computer",
        "Monitor",
        "Battery",
        "Television",
        "Printer",
        "Refrigerator",
        "Air Conditioner",
        "PCB",
        "Other",
      ],
      index: true,
    },

    weight: {
      type: Number,
      required: true,
      min: [0.1, "Weight must be greater than 0."],
    },

    // =====================================================
    // PICKUP LOCATION
    // =====================================================

    location: {
      type: String,
      required: true,
      trim: true,
      maxlength: 150,
    },

    address: {
      type: String,
      required: true,
      trim: true,
      maxlength: 500,
    },

    // =====================================================
    // SCHEDULE
    // =====================================================

    pickupDate: {
      type: Date,
      required: true,
      index: true,
    },

    pickupTime: {
      type: String,
      required: true,
      trim: true,
    },

    // =====================================================
    // PICKUP STATUS
    // =====================================================

    status: {
      type: String,
      enum: [
        "PENDING",
        "SCHEDULED",
        "ASSIGNED",
        "PICKED_UP",
        "COMPLETED",
        "CANCELLED",
      ],
      default: "PENDING",
      index: true,
    },

    // =====================================================
    // COLLECTOR INFORMATION
    // =====================================================

    collector: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
      index: true,
    },

    // =====================================================
    // RECYCLER INFORMATION
    // =====================================================

    recycler: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    // =====================================================
    // ADDITIONAL INFORMATION
    // =====================================================

    notes: {
      type: String,
      trim: true,
      maxlength: 1000,
      default: "",
    },

    // =====================================================
    // E-WASTE ESTIMATED VALUE
    // =====================================================

    estimatedValue: {
      type: Number,
      min: 0,
      default: 0,
    },

    // =====================================================
    // AI CLASSIFICATION
    // =====================================================

    aiClassification: {
      category: {
        type: String,
        default: null,
      },

      confidence: {
        type: Number,
        min: 0,
        max: 100,
        default: null,
      },

      model: {
        type: String,
        default: null,
      },
    },

    // =====================================================
    // TOXICITY / HAZARD ASSESSMENT
    // =====================================================

    toxicity: {
      level: {
        type: String,
        enum: [
          "LOW",
          "MEDIUM",
          "HIGH",
          "CRITICAL",
        ],
        default: null,
      },

      score: {
        type: Number,
        min: 0,
        max: 100,
        default: null,
      },

      hazardousMaterials: {
        type: [String],
        default: [],
      },
    },

    // =====================================================
    // REWARD INFORMATION
    // =====================================================

    rewardPoints: {
      type: Number,
      min: 0,
      default: 0,
    },

    // =====================================================
    // COMPLETION INFORMATION
    // =====================================================

    completedAt: {
      type: Date,
      default: null,
    },

    cancelledAt: {
      type: Date,
      default: null,
    },

    cancellationReason: {
      type: String,
      trim: true,
      maxlength: 500,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);


// =========================================================
// INDEXES
// =========================================================

pickupSchema.index({
  user: 1,
  createdAt: -1,
});

pickupSchema.index({
  status: 1,
  pickupDate: 1,
});

pickupSchema.index({
  category: 1,
  status: 1,
});


// =========================================================
// STATUS HANDLING
// =========================================================

pickupSchema.pre(
  "save",
  function (next) {
    if (
      this.isModified("status")
    ) {
      if (
        this.status ===
        "COMPLETED"
      ) {
        this.completedAt =
          new Date();
      }

      if (
        this.status ===
        "CANCELLED"
      ) {
        this.cancelledAt =
          new Date();
      }
    }

    next();
  }
);


// =========================================================
// EXPORT MODEL
// =========================================================

const Pickup =
  mongoose.model(
    "Pickup",
    pickupSchema
  );

module.exports = Pickup;
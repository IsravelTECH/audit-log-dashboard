const mongoose = require("mongoose");

const logSchema = new mongoose.Schema(
  {
    actor: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      required: true,
    },
    action: {
      type: String,
      required: true,
    },
    resource: {
      type: String,
      required: true,
    },
    resourceType: {
      type: String,
      required: true,
    },
    ipAddress: {
      type: String,
      required: true,
    },
    region: {
      type: String,
      required: true,
    },
    severity: {
      type: String,
      enum: ["LOW", "MEDIUM", "HIGH"],
      required: true,
    },
    status: {
      type: String,
      enum: ["Resolved", "Unresolved"],
      default: "Unresolved",
    },
    timestamp: {
      type: Date,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);
// Database Indexes
// Database Indexes

logSchema.index({
  actor:1
});


logSchema.index({
  severity:1
});


logSchema.index({
  status:1
});


logSchema.index({
  role:1
});


logSchema.index({
  region:1
});


logSchema.index({
  timestamp:-1
});


// Text search index

logSchema.index({

  actor:"text",

  action:"text",

  resource:"text",

  ipAddress:"text"

});

module.exports = mongoose.model("Log", logSchema);

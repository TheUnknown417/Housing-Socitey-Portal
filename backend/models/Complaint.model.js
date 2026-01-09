import mongoose from "mongoose";

const ComplaintSchema = new mongoose.Schema(
  {
    complaintBy: {
      userId: String,
      name: String,
      unit: String,
    },
    category: String,
    description: String,
    status: {
      type: String,
      default: "Pending",
      enum: ["Pending", "In Progress", "Resolved"],
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
    priority: String,
    notes: {
      type: String,
      default: "",
    },
  },
  {
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
    timestamps: false,
  }
);

const getPriority = (category) => {
  switch ((category || "").toLowerCase()) {
    case "security":
      return "High";
    case "plumbing":
    case "electricity":
      return "High";
    default:
      return "Medium";
  }
};

ComplaintSchema.pre("save", function (next) {
  if (!this.priority) {
    this.priority = getPriority(this.category);
  }
  next();
});

ComplaintSchema.virtual("daysOpen").get(function () {
  const now = Date.now();
  return Math.floor((now - this.createdAt) / (1000 * 60 * 60 * 24));
});

const Complaint = mongoose.model("Complaint", ComplaintSchema);

export default Complaint;






import Complaint from "../models/Complaint.model.js";

const serializeComplaint = (doc) => {
  if (!doc) return null;
  return doc.toObject({ virtuals: true });
};

const computePriority = (category) => {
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

export const createComplaint = async (req, res) => {
  try {
    const { complaintBy, category, description, unit } = req.body;

    if (!complaintBy?.userId || !complaintBy?.name) {
      return res.status(400).json({
        success: false,
        message: "complaintBy.userId and complaintBy.name are required",
      });
    }

    if (!category || !description) {
      return res.status(400).json({
        success: false,
        message: "Category and description are required",
      });
    }

    const payload = new Complaint({
      complaintBy: {
        userId: complaintBy.userId,
        name: complaintBy.name,
        unit: complaintBy.unit || unit || "",
      },
      category,
      description,
      status: "Pending",
      priority: computePriority(category),
    });

    const saved = await payload.save();
    const complaint = serializeComplaint(saved);

    const io = req.app.get("io");
    io?.emit("complaint:new", complaint);

    res.status(201).json({ success: true, data: complaint });
  } catch (error) {
    console.error("Create complaint error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Unable to create complaint",
    });
  }
};

export const getComplaints = async (req, res) => {
  try {
    const { category, status, priority, unit, sort = "newest", userId } = req.query;

    const query = {};

    if (category) query.category = category;
    if (status) query.status = status;
    if (priority) query.priority = priority;
    if (unit) query["complaintBy.unit"] = unit;
    if (userId) query["complaintBy.userId"] = userId;

    const complaints = await Complaint.find(query).sort({
      createdAt: sort === "oldest" ? 1 : -1,
    });

    res.status(200).json({
      success: true,
      data: complaints.map(serializeComplaint),
    });
  } catch (error) {
    console.error("Get complaints error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Unable to fetch complaints",
    });
  }
};

export const getComplaintById = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
      return res.status(404).json({ success: false, message: "Complaint not found" });
    }

    res.status(200).json({ success: true, data: serializeComplaint(complaint) });
  } catch (error) {
    console.error("Get complaint by id error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Unable to fetch complaint",
    });
  }
};

export const updateComplaintStatus = async (req, res) => {
  try {
    const { status, notes } = req.body;

    if (!status) {
      return res.status(400).json({
        success: false,
        message: "Status is required",
      });
    }

    const updated = await Complaint.findByIdAndUpdate(
      req.params.id,
      {
        status,
        ...(notes !== undefined ? { notes } : {}),
      },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ success: false, message: "Complaint not found" });
    }

    const complaint = serializeComplaint(updated);
    const io = req.app.get("io");
    io?.emit("complaint:update", complaint);

    res.status(200).json({ success: true, data: complaint });
  } catch (error) {
    console.error("Update complaint status error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Unable to update complaint",
    });
  }
};

export const updateComplaint = async (req, res) => {
  try {
    const { category, description, status, priority, notes, unit } = req.body;

    const update = {};
    if (category) {
      update.category = category;
      update.priority = computePriority(category);
    }
    if (description) update.description = description;
    if (status) update.status = status;
    if (priority) update.priority = priority;
    if (notes !== undefined) update.notes = notes;
    if (unit) update["complaintBy.unit"] = unit;

    const updated = await Complaint.findByIdAndUpdate(req.params.id, update, {
      new: true,
    });

    if (!updated) {
      return res.status(404).json({ success: false, message: "Complaint not found" });
    }

    const complaint = serializeComplaint(updated);
    const io = req.app.get("io");
    io?.emit("complaint:update", complaint);

    res.status(200).json({ success: true, data: complaint });
  } catch (error) {
    console.error("Update complaint error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Unable to update complaint",
    });
  }
};






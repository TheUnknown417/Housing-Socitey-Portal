import Announcement from '../models/Announcement.model.js';

// @desc    Get all announcements
// @route   GET /api/announcements
// @access  Public (both admin and resident)
export const getAnnouncements = async (req, res) => {
  try {
    const { priority, category } = req.query;
    
    let query = { isActive: true };
    
    if (priority) {
      query.priority = priority;
    }
    
    if (category) {
      query.category = category;
    }
    
    const announcements = await Announcement.find(query)
      .populate('createdBy', 'name email')
      .sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      data: announcements,
    });
  } catch (error) {
    console.error('Get announcements error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Error fetching announcements',
    });
  }
};

// @desc    Get single announcement
// @route   GET /api/announcements/:id
// @access  Public
export const getAnnouncement = async (req, res) => {
  try {
    const announcement = await Announcement.findById(req.params.id)
      .populate('createdBy', 'name email');
    
    if (!announcement) {
      return res.status(404).json({
        success: false,
        message: 'Announcement not found',
      });
    }
    
    res.status(200).json({
      success: true,
      data: announcement,
    });
  } catch (error) {
    console.error('Get announcement error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Error fetching announcement',
    });
  }
};

// @desc    Create announcement
// @route   POST /api/announcements
// @access  Admin
export const createAnnouncement = async (req, res) => {
  try {
    const { title, description, category, priority, date } = req.body;
    
    if (!title || !description || !category || !date) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields',
      });
    }
    
    const announcement = await Announcement.create({
      title,
      description,
      category,
      priority: priority || 'Medium',
      date,
      createdBy: req.user.userId,
    });
    
    const populatedAnnouncement = await Announcement.findById(announcement._id)
      .populate('createdBy', 'name email');
    
    res.status(201).json({
      success: true,
      message: 'Announcement created successfully',
      data: populatedAnnouncement,
    });
  } catch (error) {
    console.error('Create announcement error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Error creating announcement',
    });
  }
};

// @desc    Update announcement
// @route   PUT /api/announcements/:id
// @access  Admin
export const updateAnnouncement = async (req, res) => {
  try {
    const { title, description, category, priority, date, isActive } = req.body;
    
    const announcement = await Announcement.findById(req.params.id);
    
    if (!announcement) {
      return res.status(404).json({
        success: false,
        message: 'Announcement not found',
      });
    }
    
    // Update fields
    if (title) announcement.title = title;
    if (description) announcement.description = description;
    if (category) announcement.category = category;
    if (priority) announcement.priority = priority;
    if (date) announcement.date = date;
    if (typeof isActive === 'boolean') announcement.isActive = isActive;
    
    await announcement.save();
    
    const populatedAnnouncement = await Announcement.findById(announcement._id)
      .populate('createdBy', 'name email');
    
    res.status(200).json({
      success: true,
      message: 'Announcement updated successfully',
      data: populatedAnnouncement,
    });
  } catch (error) {
    console.error('Update announcement error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Error updating announcement',
    });
  }
};

// @desc    Delete announcement
// @route   DELETE /api/announcements/:id
// @access  Admin
export const deleteAnnouncement = async (req, res) => {
  try {
    const announcement = await Announcement.findById(req.params.id);
    
    if (!announcement) {
      return res.status(404).json({
        success: false,
        message: 'Announcement not found',
      });
    }
    
    await announcement.deleteOne();
    
    res.status(200).json({
      success: true,
      message: 'Announcement deleted successfully',
    });
  } catch (error) {
    console.error('Delete announcement error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Error deleting announcement',
    });
  }
};


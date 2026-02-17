const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Project title is required'],
        trim: true,
        maxlength: [100, 'Title cannot exceed 100 characters']
    },
    description: {
        type: String,
        required: [true, 'Project description is required'],
        trim: true,
        maxlength: [500, 'Description cannot exceed 500 characters']
    },
    longDescription: {
        type: String,
        required: false,
        maxlength: [2000, 'Long description cannot exceed 2000 characters']
    },
    imageUrl: {
        type: String,
        required: false,
        default: 'https://via.placeholder.com/400x300/6c757d/ffffff?text=Project+Image'
    },
    technologies: [{
        type: String,
        trim: true,
        maxlength: [50, 'Technology name cannot exceed 50 characters']
    }],
    githubUrl: {
        type: String,
        required: false,
        match: [/^https?:\/\/github\.com\/.+/, 'Please enter a valid GitHub URL']
    },
    liveUrl: {
        type: String,
        required: false,
        match: [/^https?:\/\/.+/, 'Please enter a valid URL']
    },
    category: {
        type: String,
        enum: ['web', 'mobile', 'ai-ml', 'data-science', 'other'],
        default: 'web'
    },
    featured: {
        type: Boolean,
        default: false
    },
    order: {
        type: Number,
        default: 0
    },
    status: {
        type: String,
        enum: ['completed', 'in-progress', 'planned'],
        default: 'completed'
    }
}, {
    timestamps: true
});

// Indexes for better query performance
projectSchema.index({ category: 1, featured: 1 });
projectSchema.index({ order: 1 });
projectSchema.index({ status: 1 });

module.exports = mongoose.model('Project', projectSchema);

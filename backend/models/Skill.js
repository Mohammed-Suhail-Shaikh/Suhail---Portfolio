const mongoose = require('mongoose');

const skillSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Skill name is required'],
        trim: true,
        maxlength: [100, 'Skill name cannot exceed 100 characters']
    },
    category: {
        type: String,
        required: [true, 'Skill category is required'],
        enum: ['programming', 'web-technologies', 'databases', 'tools', 'soft-skills', 'other'],
        default: 'other'
    },
    proficiency: {
        type: Number,
        required: [true, 'Proficiency level is required'],
        min: [0, 'Proficiency cannot be less than 0'],
        max: [100, 'Proficiency cannot exceed 100']
    },
    icon: {
        type: String,
        required: false,
        default: 'fas fa-code'
    },
    description: {
        type: String,
        required: false,
        maxlength: [200, 'Description cannot exceed 200 characters']
    },
    order: {
        type: Number,
        default: 0
    },
    active: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
});

// Indexes for better query performance
skillSchema.index({ category: 1, active: 1 });
skillSchema.index({ order: 1 });
skillSchema.index({ proficiency: -1 });

module.exports = mongoose.model('Skill', skillSchema);

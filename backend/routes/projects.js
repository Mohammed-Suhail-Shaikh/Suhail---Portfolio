const express = require('express');
const router = express.Router();
const Project = require('../models/Project');

// GET - Get all projects
router.get('/', async (req, res) => {
    try {
        const { category, featured, status, limit = 20, page = 1 } = req.query;

        // Build filter object
        const filter = { active: true };
        if (category) filter.category = category;
        if (featured !== undefined) filter.featured = featured === 'true';
        if (status) filter.status = status;

        // Calculate pagination
        const skip = (parseInt(page) - 1) * parseInt(limit);
        const limitNum = parseInt(limit);

        // Get projects with pagination
        const projects = await Project.find(filter)
            .sort({ order: 1, createdAt: -1 })
            .skip(skip)
            .limit(limitNum)
            .select('-__v');

        // Get total count for pagination
        const total = await Project.countDocuments(filter);

        res.json({
            success: true,
            count: projects.length,
            total,
            page: parseInt(page),
            totalPages: Math.ceil(total / limitNum),
            data: projects
        });

    } catch (error) {
        console.error('Get projects error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch projects'
        });
    }
});

// GET - Get featured projects
router.get('/featured', async (req, res) => {
    try {
        const projects = await Project.find({ featured: true, active: true })
            .sort({ order: 1, createdAt: -1 })
            .limit(6)
            .select('-__v');

        res.json({
            success: true,
            count: projects.length,
            data: projects
        });

    } catch (error) {
        console.error('Get featured projects error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch featured projects'
        });
    }
});

// GET - Get project by ID
router.get('/:id', async (req, res) => {
    try {
        const project = await Project.findById(req.params.id).select('-__v');
        
        if (!project) {
            return res.status(404).json({
                success: false,
                message: 'Project not found'
            });
        }

        res.json({
            success: true,
            data: project
        });

    } catch (error) {
        console.error('Get project error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch project'
        });
    }
});

// POST - Create new project (for admin purposes)
router.post('/', async (req, res) => {
    try {
        const project = new Project(req.body);
        await project.save();

        res.status(201).json({
            success: true,
            message: 'Project created successfully',
            data: project
        });

    } catch (error) {
        console.error('Create project error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to create project',
            error: error.message
        });
    }
});

// PUT - Update project
router.put('/:id', async (req, res) => {
    try {
        const project = await Project.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        ).select('-__v');

        if (!project) {
            return res.status(404).json({
                success: false,
                message: 'Project not found'
            });
        }

        res.json({
            success: true,
            message: 'Project updated successfully',
            data: project
        });

    } catch (error) {
        console.error('Update project error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to update project',
            error: error.message
        });
    }
});

// DELETE - Delete project (for admin purposes)
router.delete('/:id', async (req, res) => {
    try {
        const project = await Project.findByIdAndDelete(req.params.id);

        if (!project) {
            return res.status(404).json({
                success: false,
                message: 'Project not found'
            });
        }

        res.json({
            success: true,
            message: 'Project deleted successfully'
        });

    } catch (error) {
        console.error('Delete project error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to delete project'
        });
    }
});

module.exports = router;

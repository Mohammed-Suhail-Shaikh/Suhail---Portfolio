const express = require('express');
const router = express.Router();
const Skill = require('../models/Skill');

// GET - Get all skills
router.get('/', async (req, res) => {
    try {
        const { category, active } = req.query;

        // Build filter object
        const filter = {};
        if (category) filter.category = category;
        if (active !== undefined) filter.active = active === 'true';

        const skills = await Skill.find(filter)
            .sort({ order: 1, proficiency: -1 })
            .select('-__v');

        res.json({
            success: true,
            count: skills.length,
            data: skills
        });

    } catch (error) {
        console.error('Get skills error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch skills'
        });
    }
});

// GET - Get skills by category
router.get('/category/:category', async (req, res) => {
    try {
        const skills = await Skill.find({ 
            category: req.params.category, 
            active: true 
        })
        .sort({ order: 1, proficiency: -1 })
        .select('-__v');

        res.json({
            success: true,
            count: skills.length,
            category: req.params.category,
            data: skills
        });

    } catch (error) {
        console.error('Get skills by category error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch skills by category'
        });
    }
});

// GET - Get skill by ID
router.get('/:id', async (req, res) => {
    try {
        const skill = await Skill.findById(req.params.id).select('-__v');
        
        if (!skill) {
            return res.status(404).json({
                success: false,
                message: 'Skill not found'
            });
        }

        res.json({
            success: true,
            data: skill
        });

    } catch (error) {
        console.error('Get skill error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch skill'
        });
    }
});

// POST - Create new skill (for admin purposes)
router.post('/', async (req, res) => {
    try {
        const skill = new Skill(req.body);
        await skill.save();

        res.status(201).json({
            success: true,
            message: 'Skill created successfully',
            data: skill
        });

    } catch (error) {
        console.error('Create skill error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to create skill',
            error: error.message
        });
    }
});

// PUT - Update skill
router.put('/:id', async (req, res) => {
    try {
        const skill = await Skill.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        ).select('-__v');

        if (!skill) {
            return res.status(404).json({
                success: false,
                message: 'Skill not found'
            });
        }

        res.json({
            success: true,
            message: 'Skill updated successfully',
            data: skill
        });

    } catch (error) {
        console.error('Update skill error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to update skill',
            error: error.message
        });
    }
});

// DELETE - Delete skill (for admin purposes)
router.delete('/:id', async (req, res) => {
    try {
        const skill = await Skill.findByIdAndDelete(req.params.id);

        if (!skill) {
            return res.status(404).json({
                success: false,
                message: 'Skill not found'
            });
        }

        res.json({
            success: true,
            message: 'Skill deleted successfully'
        });

    } catch (error) {
        console.error('Delete skill error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to delete skill'
        });
    }
});

module.exports = router;

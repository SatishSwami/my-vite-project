const express = require('express');
const { Society, Event, Penalty } = require('../models');
const router = express.Router();

// Get all societies
router.get('/', async (req, res) => {
  try {
    const societies = await Society.findAll({
      include: [
        {
          model: Penalty,
          attributes: ['points', 'status']
        }
      ]
    });

    res.json(societies);
  } catch (error) {
    console.error('Error fetching societies:', error);
    res.status(500).json({ error: 'Failed to fetch societies' });
  }
});

// Get society profile
router.get('/:id/profile', async (req, res) => {
  try {
    const { id } = req.params;
    
    const society = await Society.findByPk(id, {
      include: [
        {
          model: Penalty,
          where: { status: 'active' },
          required: false
        }
      ]
    });

    if (!society) {
      return res.status(404).json({ error: 'Society not found' });
    }

    // Get recent events
    const recentEvents = await Event.findAll({
      include: [{
        model: require('../models').Visit,
        where: { society_id: id },
        attributes: ['id', 'start_time']
      }],
      order: [['timestamp', 'DESC']],
      limit: 10
    });

    res.json({
      society,
      recentEvents,
      totalPenalties: society.Penalties?.reduce((sum, p) => sum + p.points, 0) || 0
    });
  } catch (error) {
    console.error('Error fetching society profile:', error);
    res.status(500).json({ error: 'Failed to fetch society profile' });
  }
});

module.exports = router;
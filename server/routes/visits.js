const express = require('express');
const { Visit, Event, Society, Vehicle } = require('../models');
const router = express.Router();

// Start visit
router.post('/start', async (req, res) => {
  try {
    const { society_id, gps } = req.body;
    const machineToken = req.headers['x-machine-token'];

    if (!machineToken) {
      return res.status(401).json({ error: 'Machine token required' });
    }

    // Find vehicle by token (simplified - in production, hash and compare)
    const vehicle = await Vehicle.findOne({
      where: { machine_token_hash: machineToken }
    });

    if (!vehicle) {
      return res.status(401).json({ error: 'Invalid machine token' });
    }

    const visit = await Visit.create({
      vehicle_id: vehicle.id,
      society_id,
      start_time: new Date(),
      gps,
      status: 'ongoing'
    });

    res.status(201).json({
      message: 'Visit started',
      visit_id: visit.id
    });
  } catch (error) {
    console.error('Error starting visit:', error);
    res.status(500).json({ error: 'Failed to start visit' });
  }
});

// Add event to visit
router.post('/event', async (req, res) => {
  try {
    const { visit_id, inlet_type, sensor_data, weight, image_url } = req.body;

    // Determine compliance based on sensor data
    let result = 'compliant';
    if (sensor_data.moisture > 70 || sensor_data.metal_detected || sensor_data.tvoc > 1000) {
      result = 'non_compliant';
    }

    const event = await Event.create({
      visit_id,
      inlet_type,
      sensor_data,
      result,
      weight,
      image_url,
      timestamp: new Date()
    });

    // If non-compliant, emit socket event
    if (result === 'non_compliant') {
      const io = req.app.get('io');
      const visit = await Visit.findByPk(visit_id, {
        include: [Society]
      });

      io.emit('event:non_compliant', {
        event_id: event.id,
        society_name: visit.Society.name,
        inlet_type,
        sensor_data,
        timestamp: event.timestamp
      });
    }

    res.status(201).json({
      message: 'Event recorded',
      event_id: event.id,
      result
    });
  } catch (error) {
    console.error('Error recording event:', error);
    res.status(500).json({ error: 'Failed to record event' });
  }
});

// End visit
router.post('/end', async (req, res) => {
  try {
    const { visit_id } = req.body;

    await Visit.update(
      { 
        end_time: new Date(),
        status: 'completed'
      },
      { where: { id: visit_id } }
    );

    res.json({ message: 'Visit ended successfully' });
  } catch (error) {
    console.error('Error ending visit:', error);
    res.status(500).json({ error: 'Failed to end visit' });
  }
});

module.exports = router;
const express = require('express');
const { Visit, Event, Society, Vehicle, Penalty } = require('../models');
const router = express.Router();

// Demo endpoint - creates sample visit with events
router.post('/run', async (req, res) => {
  try {
    const { society_id = 1 } = req.body;

    // Find or create demo vehicle
    let vehicle = await Vehicle.findOne({ where: { vehicle_id: 'DEMO-001' } });
    if (!vehicle) {
      vehicle = await Vehicle.create({
        vehicle_id: 'DEMO-001',
        machine_token_hash: 'demo-token-hash'
      });
    }

    // Create demo visit
    const visit = await Visit.create({
      vehicle_id: vehicle.id,
      society_id,
      start_time: new Date(),
      status: 'ongoing',
      gps: { lat: 28.6139, lng: 77.2090 }
    });

    // Create 3 demo events
    const events = [
      {
        visit_id: visit.id,
        inlet_type: 'wet',
        sensor_data: {
          moisture: 45,
          metal_detected: false,
          tvoc: 200,
          temperature: 25,
          weight: 2.5
        },
        result: 'compliant',
        weight: 2.5,
        timestamp: new Date()
      },
      {
        visit_id: visit.id,
        inlet_type: 'dry',
        sensor_data: {
          moisture: 15,
          metal_detected: false,
          tvoc: 150,
          temperature: 24,
          weight: 1.8
        },
        result: 'compliant',
        weight: 1.8,
        timestamp: new Date(Date.now() + 60000)
      },
      {
        visit_id: visit.id,
        inlet_type: 'wet',
        sensor_data: {
          moisture: 85,
          metal_detected: true,
          tvoc: 1200,
          temperature: 28,
          weight: 3.2
        },
        result: 'non_compliant',
        weight: 3.2,
        timestamp: new Date(Date.now() + 120000)
      }
    ];

    const createdEvents = await Event.bulkCreate(events);

    // Add penalty for non-compliant event
    const nonCompliantEvent = createdEvents.find(e => e.result === 'non_compliant');
    if (nonCompliantEvent) {
      await Penalty.create({
        society_id,
        event_id: nonCompliantEvent.id,
        points: 10,
        type: 'improper_segregation',
        description: 'Metal detected in wet waste with high moisture content'
      });

      // Update society penalty points
      await Society.increment('penalty_points', {
        by: 10,
        where: { id: society_id }
      });
    }

    // Add reward points for compliant events
    const compliantCount = createdEvents.filter(e => e.result === 'compliant').length;
    if (compliantCount > 0) {
      await Society.increment('reward_points', {
        by: compliantCount * 5,
        where: { id: society_id }
      });
    }

    // End visit
    await Visit.update(
      { 
        end_time: new Date(),
        status: 'completed'
      },
      { where: { id: visit.id } }
    );

    // Emit socket event for non-compliant
    const io = req.app.get('io');
    const society = await Society.findByPk(society_id);
    
    io.emit('event:non_compliant', {
      event_id: nonCompliantEvent.id,
      society_name: society.name,
      inlet_type: 'wet',
      sensor_data: nonCompliantEvent.sensor_data,
      timestamp: nonCompliantEvent.timestamp
    });

    res.json({
      message: 'Demo visit completed successfully',
      visit_id: visit.id,
      events_created: createdEvents.length,
      penalty_points_added: 10,
      reward_points_added: compliantCount * 5
    });
  } catch (error) {
    console.error('Demo run error:', error);
    res.status(500).json({ error: 'Demo run failed' });
  }
});

module.exports = router;
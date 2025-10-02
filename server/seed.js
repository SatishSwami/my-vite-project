const { sequelize, Society, Vehicle, User, Event, Visit, Penalty } = require('./models');

async function seedDatabase() {
  try {
    // Sync database
    await sequelize.sync({ force: true });
    console.log('Database synced');

    // Create societies
    const societies = [];
    const societyNames = [
      'Green Valley Apartments', 'Sunshine Residency', 'Eco Gardens', 'Palm Heights',
      'Royal Enclave', 'Lotus Gardens', 'Silver Oak Society', 'Golden Gate Complex',
      'Emerald Heights', 'Diamond Plaza', 'Ruby Residency', 'Sapphire Towers',
      'Pearl Gardens', 'Crystal Heights', 'Jade Apartments', 'Opal Residency',
      'Amber Complex', 'Coral Gardens', 'Ivory Towers', 'Platinum Heights',
      'Bronze Gardens', 'Copper Residency', 'Steel Heights', 'Iron Complex',
      'Titanium Towers', 'Aluminum Gardens', 'Zinc Residency', 'Nickel Heights',
      'Cobalt Complex', 'Chromium Gardens'
    ];

    for (let i = 0; i < 30; i++) {
      const society = await Society.create({
        name: societyNames[i],
        qr_code: `QR${String(i + 1).padStart(3, '0')}`,
        address: `${i + 1}, Sector ${Math.floor(i / 5) + 1}, New Delhi, 110001`,
        zone: `Zone-${String.fromCharCode(65 + Math.floor(i / 10))}`,
        penalty_points: Math.floor(Math.random() * 50),
        reward_points: Math.floor(Math.random() * 100),
        status: Math.random() > 0.1 ? 'active' : 'inactive'
      });
      societies.push(society);
    }
    console.log('Created 30 societies');

    // Create vehicles
    const vehicles = [];
    for (let i = 1; i <= 10; i++) {
      const vehicle = await Vehicle.create({
        vehicle_id: `VEH-${String(i).padStart(3, '0')}`,
        machine_token_hash: `token_hash_${i}`,
        last_seen: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000)
      });
      vehicles.push(vehicle);
    }
    console.log('Created 10 vehicles');

    // Create users
    const users = [];
    
    // Admin user
    const admin = await User.create({
      name: 'System Admin',
      email: 'admin@smartwaste.com',
      password_hash: 'admin123',
      role: 'ulb_admin',
      phone: '+91-9999999999'
    });
    users.push(admin);

    // Society admins
    for (let i = 0; i < 10; i++) {
      const user = await User.create({
        name: `Society Admin ${i + 1}`,
        email: `society${i + 1}@example.com`,
        password_hash: 'password123',
        role: 'society_admin',
        phone: `+91-98765${String(i).padStart(5, '0')}`,
        society_id: societies[i].id
      });
      users.push(user);
    }

    // Drivers
    for (let i = 0; i < 5; i++) {
      const user = await User.create({
        name: `Driver ${i + 1}`,
        email: `driver${i + 1}@example.com`,
        password_hash: 'driver123',
        role: 'driver',
        phone: `+91-87654${String(i).padStart(5, '0')}`
      });
      users.push(user);
    }
    console.log('Created users');

    // Create visits and events
    const visits = [];
    const events = [];
    
    for (let i = 0; i < 100; i++) {
      const randomSociety = societies[Math.floor(Math.random() * societies.length)];
      const randomVehicle = vehicles[Math.floor(Math.random() * vehicles.length)];
      const startTime = new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000);
      
      const visit = await Visit.create({
        vehicle_id: randomVehicle.id,
        society_id: randomSociety.id,
        start_time: startTime,
        end_time: new Date(startTime.getTime() + Math.random() * 2 * 60 * 60 * 1000),
        status: 'completed',
        gps: {
          lat: 28.6139 + (Math.random() - 0.5) * 0.1,
          lng: 77.2090 + (Math.random() - 0.5) * 0.1
        }
      });
      visits.push(visit);

      // Create 1-3 events per visit
      const eventCount = Math.floor(Math.random() * 3) + 1;
      for (let j = 0; j < eventCount; j++) {
        const moisture = Math.random() * 100;
        const metalDetected = Math.random() > 0.8;
        const tvoc = Math.random() * 2000;
        const isCompliant = moisture < 70 && !metalDetected && tvoc < 1000;

        const event = await Event.create({
          visit_id: visit.id,
          inlet_type: Math.random() > 0.5 ? 'wet' : 'dry',
          sensor_data: {
            moisture,
            metal_detected: metalDetected,
            tvoc,
            temperature: 20 + Math.random() * 15,
            weight: Math.random() * 5
          },
          result: isCompliant ? 'compliant' : 'non_compliant',
          weight: Math.random() * 5,
          timestamp: new Date(startTime.getTime() + j * 10 * 60 * 1000)
        });
        events.push(event);

        // Create penalty for non-compliant events
        if (!isCompliant && Math.random() > 0.5) {
          await Penalty.create({
            society_id: randomSociety.id,
            event_id: event.id,
            points: Math.floor(Math.random() * 20) + 5,
            type: 'improper_segregation',
            description: `Non-compliant waste detected: ${metalDetected ? 'Metal contamination' : 'High moisture/TVOC levels'}`,
            status: Math.random() > 0.3 ? 'active' : 'paid'
          });
        }
      }
    }
    
    console.log(`Created ${visits.length} visits and ${events.length} events`);
    console.log('Database seeded successfully!');
    
  } catch (error) {
    console.error('Seeding error:', error);
  } finally {
    await sequelize.close();
  }
}

// Run seeding
if (require.main === module) {
  seedDatabase();
}

module.exports = seedDatabase;
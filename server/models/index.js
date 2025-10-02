const { Sequelize } = require('sequelize');

// TODO: Add your MySQL database URL
const sequelize = new Sequelize(process.env.DATABASE_URL || 'mysql://root:password@localhost:3306/smart_waste', {
  dialect: 'mysql',
  logging: false
});

const models = {
  User: require('./user')(sequelize),
  Society: require('./society')(sequelize),
  Vehicle: require('./vehicle')(sequelize),
  Visit: require('./visit')(sequelize),
  Event: require('./event')(sequelize),
  Penalty: require('./penalty')(sequelize),
  Payment: require('./payment')(sequelize)
};

// Define associations
models.User.belongsTo(models.Society, { foreignKey: 'society_id' });
models.Society.hasMany(models.User, { foreignKey: 'society_id' });

models.Visit.belongsTo(models.Vehicle, { foreignKey: 'vehicle_id' });
models.Visit.belongsTo(models.Society, { foreignKey: 'society_id' });
models.Vehicle.hasMany(models.Visit, { foreignKey: 'vehicle_id' });
models.Society.hasMany(models.Visit, { foreignKey: 'society_id' });

models.Event.belongsTo(models.Visit, { foreignKey: 'visit_id' });
models.Visit.hasMany(models.Event, { foreignKey: 'visit_id' });

models.Penalty.belongsTo(models.Society, { foreignKey: 'society_id' });
models.Penalty.belongsTo(models.Event, { foreignKey: 'event_id' });
models.Society.hasMany(models.Penalty, { foreignKey: 'society_id' });

models.Payment.belongsTo(models.Society, { foreignKey: 'society_id' });
models.Society.hasMany(models.Payment, { foreignKey: 'society_id' });

module.exports = { sequelize, ...models };
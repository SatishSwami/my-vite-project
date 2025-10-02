const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Event = sequelize.define('Event', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    visit_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'visits',
        key: 'id'
      }
    },
    inlet_type: {
      type: DataTypes.ENUM('wet', 'dry', 'mixed'),
      allowNull: false
    },
    sensor_data: {
      type: DataTypes.JSON,
      allowNull: false,
      comment: 'Contains moisture, metal_detected, tvoc, weight, temperature'
    },
    result: {
      type: DataTypes.ENUM('compliant', 'non_compliant'),
      allowNull: false
    },
    weight: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true
    },
    image_url: {
      type: DataTypes.STRING,
      allowNull: true
    },
    timestamp: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW
    }
  }, {
    tableName: 'events',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
  });

  return Event;
};
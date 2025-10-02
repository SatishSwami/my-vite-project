const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Society = sequelize.define('Society', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    qr_code: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },
    address: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    zone: {
      type: DataTypes.STRING,
      allowNull: true
    },
    penalty_points: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    },
    reward_points: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    },
    status: {
      type: DataTypes.ENUM('active', 'inactive'),
      defaultValue: 'active'
    },
    video_url: {
      type: DataTypes.STRING,
      defaultValue: '/intro.mp4'
    }
  }, {
    tableName: 'societies',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
  });

  return Society;
};
const { DataTypes } = require('sequelize');
const sequelize = require('../config/connection');

const Product = sequelize.define('Product', {
  ProductID: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  ProductName: {
    type: DataTypes.STRING(40),
    allowNull: false,
    unique: true,
  },
  SupplierID: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 1,
  },
  CategoryID: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 1,
  },
  QuantityPerUnit: {
    type: DataTypes.STRING(25),
    allowNull: false,
    defaultValue: '10 boxes x 20 bags',
  },
  UnitPrice: {
    type: DataTypes.DOUBLE,
    allowNull: false,
  },
  UnitsInStock: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0,
  },
  UnitsOnOrder: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0,
  },
  ReorderLevel: {
    type: DataTypes.INTEGER,
    allowNull: true,
    defaultValue: 0,
  },
  Discontinued: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false,
  },
}, {
    tableName: 'Products',
    timestamps: false,
})


module.exports = Product;






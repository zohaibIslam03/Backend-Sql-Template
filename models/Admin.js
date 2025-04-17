const { DataTypes } = require('sequelize')
const Database = require('../config/database')

const sequelize = Database.getSequelizeInstance()

const Admin = sequelize.define("Admin", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false
    }
}
    , {
        tableName: 'admin',
        timestamps: true
    })

module.exports = Admin
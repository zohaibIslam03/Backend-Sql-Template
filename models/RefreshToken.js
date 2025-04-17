const { DataTypes } = require('sequelize')
const Database = require('../config/database')

const sequelize = Database.getSequelizeInstance()

const RefreshToken = sequelize.define("RefreshToken", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: "WholeSaler",
            key: "id",
        },
    },
    refreshToken: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    hashedRefreshToken: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    accessToken: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    is_expired: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
    },
    expiresAt: {
        type: DataTypes.DATE,
        allowNull: false,
    },
}, {
    timestamps: true,
    tableName: 'refreshToken'
})

module.exports = RefreshToken
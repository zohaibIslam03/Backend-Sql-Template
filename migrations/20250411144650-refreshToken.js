'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('refreshToken', {
      id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
      },
      userId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'admin',
          key: 'id'
        },
        onDelete: "CASCADE"
      },
      refreshToken: {
        type: Sequelize.STRING,
        allowNull: false
      },
      hashedRefreshToken: {
        type: Sequelize.STRING,
        allowNull: false
      },
      accessToken: {
        type: Sequelize.STRING,
        allowNull: false
      },
      is_expired: {
        type: Sequelize.BOOLEAN,
        defaultValue: false
      },
      expiresAt: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      createdAt: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.fn("NOW")
      },
      updatedAt: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.fn("NOW")
      }
    })
  },

  async down(queryInterface, Sequelize) {
    queryInterface.dropTable("refreshToken")
  }
};

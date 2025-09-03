const { host } = require('pg/lib/defaults.js');

const Sequelize = require('sequelize');
const sequelize = new Sequelize('postapp', 'postgres', 'password', {
    host: 'Localhost',
    port: 5432,
    dialect: 'postgres',
});


module.exports = {
    Sequelize: Sequelize,
    sequelize: sequelize
}
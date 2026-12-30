
const env = require('./env.config')

const databaseConfig = {
  username: env.DB_USER,
  password: env.DB_PASSWORD,
  database: env.DB_NAME,
  host: env.DB_HOST,
  port: env.DB_PORT,
  dialect: 'mysql',
  logging: false,
  // Keep each backend instance to a maximum of 10 MySQL connections.
  pool: {
    max: 10,
    min: 0,
    acquire: 30000,
    idle: 10000,
    evict: 1000,
  },
}

module.exports = {
  development: databaseConfig,
  test: databaseConfig,
  production: databaseConfig,
}

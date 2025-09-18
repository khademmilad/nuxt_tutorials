import knexLib from 'knex'
import { useRuntimeConfig } from '#imports'
const config = useRuntimeConfig()
const dbConfig = {
  host: config.db.host,
  port: config.db.port,
  user: config.db.user,
  password: config.db.password,
  database: config.db.database,
}
const knex = knexLib({
  client: 'pg',
  connection: dbConfig,
})
export { knex }
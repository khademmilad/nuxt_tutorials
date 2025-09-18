import { H3Event, readBody } from 'h3'
import { knex } from '../../db/config'

export default defineEventHandler(async (event: H3Event) => {
  const idParam = event.context.params?.id
  if (!idParam) return { error: 'Missing id param' }
  const id = Number(idParam)
  if (isNaN(id)) return { error: 'Invalid id' }

  if (event.method === 'GET') {
    const todo = await knex('todos').where({ id }).first()
    if (!todo) return { error: 'Todo not found' }
    return todo
  }
  if (event.method === 'DELETE') {
    const deleted = await knex('todos').where({ id }).del()
    if (deleted) return { ok: true }
    return { error: 'Todo not found' }
  }
  if (event.method === 'PATCH') {
    const row = await knex('todos').where({ id }).first()
    if (!row) return { error: 'Todo not found' }
    await knex('todos').where({ id }).update({ completed: !row.completed })
    return { ok: true }
  }
  if (event.method === 'PUT') {
    const body = await readBody(event)
    await knex('todos').where({ id }).update({ title: body.title, completed: body.completed })
    return { ok: true }
  }
  return { error: 'Not Found' }
})

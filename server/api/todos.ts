import { H3Event, readBody } from 'h3'
import { knex } from '../db/config'

export default defineEventHandler(async (event: H3Event) => {
	if (event.method === 'GET') {
		const todos = await knex('todos').select('*').orderBy('id', 'desc')
		return todos
	}
	if (event.method === 'POST') {
		const body = await readBody(event)
		const [id] = await knex('todos').insert({ title: body.title, completed: false }).returning('id')
		return { id }
	}
	return { error: 'Not Found' }
})
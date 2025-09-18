import Keycloak from 'keycloak-js'
import { defineNuxtPlugin } from 'nuxt/app'

export default defineNuxtPlugin(() => {
const keycloak = new Keycloak({
url: process.env.KEYCLOAK_URL || 'http://localhost:8080',
realm: process.env.KEYCLOAK_REALM || 'master',
clientId: process.env.KEYCLOAK_CLIENT || 'nuxt-app'
})


return {
provide: {
keycloak
}
}
})
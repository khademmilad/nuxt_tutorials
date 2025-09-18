import { defineNuxtRouteMiddleware, useNuxtApp, navigateTo } from 'nuxt/app'
interface KeycloakInstance {
	token?: string;
	// add other properties if needed
}

export default defineNuxtRouteMiddleware((to: any, from: any) => {
  if (to.path.startsWith('/api/')) {
    return // allow API requests through
  }
  const nuxtApp = useNuxtApp()
  const $keycloak = (nuxtApp as any).$keycloak as KeycloakInstance
  const isAuthenticated = Boolean($keycloak?.token)
  if (!isAuthenticated && to.path !== '/') {
    return navigateTo('/')
  }
})
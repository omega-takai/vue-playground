import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

/**
 * GitHub Pages 404 redirect 用ルーティング復元処理
 */
function restoreRouteFromQuery(): string | null {
  const params = new URLSearchParams(window.location.search)
  const encodedPath = params.get('p')

  if (!encodedPath) return null

  try {
    return decodeURIComponent(encodedPath)
  } catch {
    return null
  }
}

async function bootstrap() {
  const app = createApp(App)
  app.use(createPinia())
  app.use(router)

  await router.isReady()

  const restoredPath = restoreRouteFromQuery()

  if (restoredPath) {
    await router.replace(restoredPath)

    // クエリを削除してクリーンURLへ
    window.history.replaceState(
      {},
      document.title,
      restoredPath
    )
  }

  app.mount('#app')
}

bootstrap()

/**
 * El worker de Atril, más un build diario del sitio.
 *
 * Atril ya llama a DEPLOY_HOOK_URL cada vez que se publica. El cron de wrangler.jsonc lo llama
 * también una vez al día, para que la actividad de GitHub del sitio se mantenga al día aunque no
 * se publique nada.
 */
import atril from './node_modules/atril-cms/src/worker/index.ts'

interface CronEnv {
  DEPLOY_HOOK_URL?: string
}

export default {
  fetch: atril.fetch,

  scheduled(_event: ScheduledController, env: CronEnv, ctx: ExecutionContext) {
    const hook = env.DEPLOY_HOOK_URL
    if (!hook) {
      console.warn('build diario: falta DEPLOY_HOOK_URL')
      return
    }
    ctx.waitUntil(
      fetch(hook, { method: 'POST' }).then(
        (res) => console.log(`build diario: el hook respondió ${res.status}`),
        (err) => console.error('build diario: el hook falló', err),
      ),
    )
  },
}

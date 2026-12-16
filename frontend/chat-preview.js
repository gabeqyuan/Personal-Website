import { createRequire } from 'node:module'
import { resolve } from 'node:path'
import { loadEnv } from 'vite'
import { chatReply, createModel } from '../netlify/lib/gabe.cjs'

// Vite doesn't run Netlify Functions. Keep the same endpoint and prompt locally,
// resolving the SDK from either of the project's existing server installs.
function localModel({ root, mode }) {
  const backend = resolve(root, '../backend')
  const env = loadEnv(mode, backend, ['API_KEY', 'GEMINI_MODEL'])
  if (!env.API_KEY) return null
  try {
    const require = createRequire(import.meta.url)
    const sdk = require.resolve('@google/generative-ai', {
      paths: [resolve(root, '../netlify/functions'), backend],
    })
    return createModel(require(sdk).GoogleGenerativeAI, env.API_KEY, env.GEMINI_MODEL)
  } catch {
    return null
  }
}

function configure(server) {
  let model
  server.middlewares.use('/.netlify/functions/chat', async (req, res) => {
    function send(status, body) {
      res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' })
      res.end(JSON.stringify(body))
    }

    if (req.method !== 'POST') return send(405, { message: 'POST required' })
    if (req.headers['sec-fetch-site'] === 'cross-site') return send(403, { message: 'Forbidden' })
    if (!req.headers['content-type']?.startsWith('application/json')) return send(415, { message: 'JSON required' })

    let payload = ''
    try {
      req.setEncoding('utf8')
      for await (const chunk of req) {
        payload += chunk
        if (payload.length > 32000) return send(413, { message: 'Request too large' })
      }
      const body = JSON.parse(payload)
      if (model === undefined) model = localModel(server.config)
      const reply = await chatReply(body, model)
      if (!reply) return send(400, { message: 'Invalid question' })
      send(200, reply)
    } catch {
      send(400, { message: 'Invalid request' })
    }
  })
}

export default {
  name: 'gabe-ai-preview',
  configureServer: configure,
  configurePreviewServer: configure,
}

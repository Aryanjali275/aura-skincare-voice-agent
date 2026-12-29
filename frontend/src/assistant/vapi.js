
import VapiModule from '@vapi-ai/web'

const Vapi = VapiModule.default ?? VapiModule

const publicKey = import.meta.env.VITE_VAPI_PUBLIC_KEY

if (!publicKey) {
  throw new Error('Vapi Public API Key is missing. Check your .env file.')
}

const vapi = new Vapi(publicKey)

export default vapi

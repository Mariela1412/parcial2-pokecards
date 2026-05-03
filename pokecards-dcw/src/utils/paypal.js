const PAYPAL_API = 'https://api-m.sandbox.paypal.com'
const CLIENT_ID = 'AYFzSaS3ghxCDY5hDMGut473eRjgLHCcP5kdq8kKKwFoErZP4zFJE_ve-PJ69qUFOgmVsiAm7zdSryFj'
const CLIENT_SECRET = 'EFr1Rp9Ju9f3oSkWAN8uOUHGBZTc3Wsgp0hdZ0_mHU2bCt6dtXKlDitNPCMl7RJpigA4v1R2WA4mwvxs'

const getAccessToken = async () => {
  const auth = btoa(`${CLIENT_ID}:${CLIENT_SECRET}`)
  const res = await fetch(`${PAYPAL_API}/v1/oauth2/token`, {
    method: 'POST',
    headers: {
      'Authorization': `Basic ${auth}`,
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: 'grant_type=client_credentials'
  })
  return (await res.json()).access_token
}

export const captureOrder = async (orderID) => {
  const token = await getAccessToken()
  const res = await fetch(`${PAYPAL_API}/v2/checkout/orders/${orderID}/capture`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    }
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.message || `HTTP ${res.status}`)
  return data
}

export const getOrderDetails = async (orderID) => {
  const token = await getAccessToken()
  const res = await fetch(`${PAYPAL_API}/v2/checkout/orders/${orderID}`, {
    headers: { 'Authorization': `Bearer ${token}` }
  })
  return res.json()
}
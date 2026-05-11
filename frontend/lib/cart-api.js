import { apiClient } from './api-client'

const CART_API_URL = '/cart'

// Generate session key for guest cart
export const getSessionKey = () => {
  if (typeof window === 'undefined') return null
  let sessionKey = localStorage.getItem('session_key')
  if (!sessionKey) {
    sessionKey = `guest_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    localStorage.setItem('session_key', sessionKey)
  }
  return sessionKey
}

// Convert backend cart to frontend format
const backendCartToFrontend = (backendCart) => {
  const cartItems = {}
  let total = 0
  backendCart.items.forEach(item => {
    // In Django REST Framework ModelSerializer, the ForeignKey is serialized as the ID
    const productId = typeof item.product === 'object' ? item.product.id : item.product;
    cartItems[productId] = item.quantity
    total += item.quantity
  })
  return { total, cartItems }
}

// Add item to cart (guest or authenticated)
export const addToCartAPI = async (productId, quantity = 1) => {
  const sessionKey = getSessionKey()
  const data = { product_id: productId, quantity }
  if (sessionKey) data.session_key = sessionKey

  const response = await apiClient(`${CART_API_URL}/add_item/`, {
    method: 'POST',
    body: data,
  })
  return backendCartToFrontend(response)
}

// Update cart item quantity
export const updateCartItemAPI = async (productId, quantity) => {
  const sessionKey = getSessionKey()
  const data = { product_id: productId, quantity }
  if (sessionKey) data.session_key = sessionKey

  const response = await apiClient(`${CART_API_URL}/update_quantity/`, {
    method: 'POST',
    body: data,
  })
  return backendCartToFrontend(response)
}

// Get current cart
export const getCartAPI = async () => {
  const sessionKey = getSessionKey()
  const params = sessionKey ? `?session_key=${sessionKey}` : ''
  const response = await apiClient(`${CART_API_URL}/${params}`)
  if (response.length > 0) {
    return backendCartToFrontend(response[0])
  }
  return { total: 0, cartItems: {} }
}

// Merge guest cart after login
export const mergeCartAPI = async () => {
  const sessionKey = getSessionKey()
  if (!sessionKey) return { total: 0, cartItems: {} }

  const response = await apiClient(`${CART_API_URL}/merge_cart/`, {
    method: 'POST',
    body: { session_key: sessionKey },
  })
  return backendCartToFrontend(response)
}
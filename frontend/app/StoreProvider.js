'use client'
import { useRef, useEffect } from 'react'
import { Provider } from 'react-redux'
import { makeStore } from '../lib/store'
import { initializeAuth } from '../lib/features/auth/authSlice'
import { loadCartAsync } from '../lib/features/cart/cartSlice'
import { fetchProducts } from '../lib/features/product/productSlice'

export default function StoreProvider({ children }) {
  const storeRef = useRef(undefined)
  const cartLoadedRef = useRef(false)
  if (!storeRef.current) {
    // Create the store instance the first time this renders
    storeRef.current = makeStore()
  }

  useEffect(() => {
    // Initialize auth state from localStorage on client mount
    storeRef.current.dispatch(initializeAuth())
    
    // Fetch products initially
    storeRef.current.dispatch(fetchProducts())

    // Load cart after auth init (supports both authenticated and guest via loadCartAsync)
    const unsubscribe = storeRef.current.subscribe(() => {
      const state = storeRef.current.getState()
      if (!state.auth.isLoading && !cartLoadedRef.current) {
        cartLoadedRef.current = true
        storeRef.current.dispatch(loadCartAsync())
        unsubscribe() // Clean up
      }
    })

    const handleUnauthorized = () => {
      Promise.all([
        import('../lib/features/auth/authSlice'),
        import('../lib/features/cart/cartSlice')
      ]).then(([{ clearAuth }, { clearCart }]) => {
        storeRef.current.dispatch(clearAuth())
        storeRef.current.dispatch(clearCart())
        // Reload guest cart if session key exists
        storeRef.current.dispatch(loadCartAsync())
      })
    }

    window.addEventListener('auth:unauthorized', handleUnauthorized)

    return () => {
      window.removeEventListener('auth:unauthorized', handleUnauthorized)
    }
  }, [])

  return <Provider store={storeRef.current}>{children}</Provider>
}
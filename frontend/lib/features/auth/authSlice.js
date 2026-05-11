import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  user: null,
  accessToken: null,
  refreshToken: null,
  isAuthenticated: false,
  isLoading: true, // Start as loading to check auth on mount
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setAuth: (state, action) => {
      state.user = action.payload.user
      state.accessToken = action.payload.accessToken
      state.refreshToken = action.payload.refreshToken
      state.isAuthenticated = true
      state.isLoading = false
    },
    clearAuth: (state) => {
      state.user = null
      state.accessToken = null
      state.refreshToken = null
      state.isAuthenticated = false
      state.isLoading = false
    },
    setLoading: (state, action) => {
      state.isLoading = action.payload
    },
    initializeAuth: (state) => {
      // This will be called on client mount to check localStorage
      if (typeof window !== 'undefined') {
        const accessToken = localStorage.getItem('access_token')
        const refreshToken = localStorage.getItem('refresh_token')
        const userStr = localStorage.getItem('user')
        if (accessToken && refreshToken) {
          // Assume user is authenticated
          state.accessToken = accessToken
          state.refreshToken = refreshToken
          state.isAuthenticated = true
          if (userStr) {
            try {
              state.user = JSON.parse(userStr)
            } catch (e) {
              // Invalid user data, ignore
            }
          }
        }
      }
      state.isLoading = false
    },
  },
})

export const { setAuth, clearAuth, setLoading, initializeAuth } = authSlice.actions
export default authSlice.reducer
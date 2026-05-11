import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { addToCartAPI, updateCartItemAPI, getCartAPI, mergeCartAPI } from '../../../lib/cart-api'

const getInitialCartState = () => {
  return { total: 0, cartItems: {}, isLoading: false }
}

// Async thunks
export const addToCartAsync = createAsyncThunk(
  'cart/addToCartAsync',
  async ({ productId, quantity = 1 }, { getState }) => {
    const result = await addToCartAPI(productId, quantity)
    return result
  }
)

export const updateCartItemAsync = createAsyncThunk(
  'cart/updateCartItemAsync',
  async ({ productId, quantity }, { getState }) => {
    const result = await updateCartItemAPI(productId, quantity)
    return result
  }
)

export const loadCartAsync = createAsyncThunk(
  'cart/loadCartAsync',
  async (_, { getState }) => {
    const result = await getCartAPI()
    return result
  }
)

export const mergeCartAsync = createAsyncThunk(
  'cart/mergeCartAsync',
  async (_, { getState }) => {
    const result = await mergeCartAPI()
    return result
  }
)

export const smartAddToCart = (productId, quantity = 1) => (dispatch, getState) => {
  dispatch(addToCartAsync({ productId, quantity }))
}

export const smartRemoveFromCart = (productId) => (dispatch, getState) => {
  const state = getState()
  const currentQuantity = state.cart.cartItems[productId]
  if (currentQuantity) {
    dispatch(updateCartItemAsync({ productId, quantity: currentQuantity - 1 }))
  }
}

export const smartDeleteItemFromCart = (productId) => (dispatch, getState) => {
  dispatch(updateCartItemAsync({ productId, quantity: 0 }))
}

const cartSlice = createSlice({
    name: 'cart',
    initialState: getInitialCartState(),
    reducers: {
        clearCart: (state) => {
            state.cartItems = {}
            state.total = 0
        },
        loadCart: (state, action) => {
            Object.assign(state, action.payload)
        },
    },
    extraReducers: (builder) => {
      builder
        .addCase(loadCartAsync.pending, (state) => {
          state.isLoading = true
        })
        .addCase(loadCartAsync.fulfilled, (state, action) => {
          Object.assign(state, action.payload)
          state.isLoading = false
        })
        .addCase(loadCartAsync.rejected, (state) => {
          state.isLoading = false
        })
        .addCase(addToCartAsync.pending, (state) => {
          state.isLoading = true
        })
        .addCase(addToCartAsync.fulfilled, (state, action) => {
          Object.assign(state, action.payload)
          state.isLoading = false
        })
        .addCase(addToCartAsync.rejected, (state) => {
          state.isLoading = false
        })
        .addCase(updateCartItemAsync.pending, (state) => {
          state.isLoading = true
        })
        .addCase(updateCartItemAsync.fulfilled, (state, action) => {
          Object.assign(state, action.payload)
          state.isLoading = false
        })
        .addCase(updateCartItemAsync.rejected, (state) => {
          state.isLoading = false
        })
        .addCase(mergeCartAsync.pending, (state) => {
          state.isLoading = true
        })
        .addCase(mergeCartAsync.fulfilled, (state, action) => {
          Object.assign(state, action.payload)
          state.isLoading = false
        })
        .addCase(mergeCartAsync.rejected, (state) => {
          state.isLoading = false
        })
    }
})

export const { clearCart, loadCart } = cartSlice.actions

export default cartSlice.reducer

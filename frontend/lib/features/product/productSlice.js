import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { apiClient } from '../../api-client'

export const fetchProducts = createAsyncThunk(
    'product/fetchProducts',
    async () => {
        const response = await apiClient('/products/')
        return response
    }
)

const productSlice = createSlice({
    name: 'product',
    initialState: {
        list: [],
        isLoading: false,
        error: null,
    },
    reducers: {
        setProduct: (state, action) => {
            state.list = action.payload
        },
        clearProduct: (state) => {
            state.list = []
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchProducts.pending, (state) => {
                state.isLoading = true
            })
            .addCase(fetchProducts.fulfilled, (state, action) => {
                state.list = action.payload
                state.isLoading = false
            })
            .addCase(fetchProducts.rejected, (state, action) => {
                state.isLoading = false
                state.error = action.error.message
            })
    }
})

export const { setProduct, clearProduct } = productSlice.actions

export default productSlice.reducer
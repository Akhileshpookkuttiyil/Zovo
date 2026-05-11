import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { apiClient } from '../../api-client'

export const fetchOrders = createAsyncThunk(
    'order/fetchOrders',
    async () => {
        const response = await apiClient('/orders/')
        return response
    }
)

const orderSlice = createSlice({
    name: 'order',
    initialState: {
        list: [],
        isLoading: false,
        error: null,
    },
    reducers: {
        clearOrders: (state) => {
            state.list = []
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchOrders.pending, (state) => {
                state.isLoading = true
            })
            .addCase(fetchOrders.fulfilled, (state, action) => {
                state.list = action.payload
                state.isLoading = false
            })
            .addCase(fetchOrders.rejected, (state, action) => {
                state.isLoading = false
                state.error = action.error.message
            })
    }
})

export const { clearOrders } = orderSlice.actions

export default orderSlice.reducer

import { configureStore } from '@reduxjs/toolkit'
import inverterReducer from '../features/inverters/inverterSlice'

const store = configureStore({
  reducer: { inverters: inverterReducer },
})

export default store

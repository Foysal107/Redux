import { configureStore } from '@reduxjs/toolkit'
import counterReducher from './features/counter/counterSlice'

export const store = configureStore({
  reducer: {
    counter:counterReducher,
  },
})
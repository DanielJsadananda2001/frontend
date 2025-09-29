import { configureStore } from '@reduxjs/toolkit';
import { reducer as usersReducer } from '../features/users/usersSlice';

export const store = configureStore({
  reducer: {
    // Add reducers here
    users: usersReducer,
  },
});

export type RootState = ReturnType <typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
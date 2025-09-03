import { configureStore } from '@reduxjs/toolkit';
import { TypedUseSelectorHook, useSelector } from 'react-redux';
import authReducer from './features/authSlice';
import cubeReducer from './features/cubeSlice';

export const store = configureStore({
    reducer: { authReducer, cubeReducer },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware({}),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export type AppStore = typeof store;

export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

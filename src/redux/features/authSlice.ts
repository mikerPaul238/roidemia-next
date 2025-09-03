import { IUser } from '@/types/user';
import { PayloadAction, createSlice } from '@reduxjs/toolkit';

interface AuthState {
    user: IUser | null;
}

const initialState: AuthState = {
    user: null,
};

export const auth = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        clearUser: () => initialState,
        setUser: (state, action: PayloadAction<IUser>) => ({
            ...state,
            user: action.payload,
        }),
    },
});

export const { clearUser, setUser } = auth.actions;
export default auth.reducer;

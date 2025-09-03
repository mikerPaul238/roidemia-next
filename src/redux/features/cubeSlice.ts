import { PayloadAction, createSlice } from '@reduxjs/toolkit';

interface CubeState {
    cube: number;
}

const initialState: CubeState = {
    cube: 0,
};

export const cube = createSlice({
    name: 'cube',
    initialState,
    reducers: {
        clearCube: () => initialState,
        setCube: (state, action: PayloadAction<number>) => ({
            ...state,
            cube: action.payload,
        }),
    },
});

export const { clearCube, setCube } = cube.actions;
export default cube.reducer;

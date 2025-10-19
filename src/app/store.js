import {configureStore} from '@reduxjs/toolkit';
import DataReducer from '../feature/DataSlice';

export const store = configureStore({
	  reducer: {
		data: DataReducer,
	  },
})
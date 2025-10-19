import { createSlice,createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";


export const fetchData = createAsyncThunk('data/fetchData', async()=>{
	const response = await axios.get('http://localhost:3000/users');
	return response.data;
})

export const AddData = createAsyncThunk('data/AddData', async(user)=>{
	const response = await axios.post('http://localhost:3000/users',user);
	return response.data;
})

export const DeleteData = createAsyncThunk('data/DeleteData', async(id)=>{
	const response = await axios.delete(`http://localhost:3000/users/${id}`);
	return response.data;
})

export const EditData = createAsyncThunk('data/EditData', async(user)=>{
	const response = await axios.put(`http://localhost:3000/users/${user.id}`, user);
	return response.data;
})

export const GetUser = createAsyncThunk('data/GetUser', async(id)=>{
	const response = await axios.get(`http://localhost:3000/users/${id}`);
	return response.data;
})


const DataSlice = createSlice({
	name: "data",
	initialState: [],
	reducers: {},
	extraReducers: (builder) => {builder
		.addCase(fetchData.fulfilled, (state, action) => {
			return action.payload;
		})
		.addCase(AddData.fulfilled, (state, action) => {
			return action.payload;
		})
		.addCase(DeleteData.fulfilled, (state, action) => {
			return action.payload;
		})
		.addCase(EditData.fulfilled, (state, action) => {
			return action.payload;
		})	
		.addCase(GetUser.fulfilled, (state, action) => {
			return action.payload;
		})
	}
});


export default DataSlice.reducer;

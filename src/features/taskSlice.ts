import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = "http://localhost:3000/api/tasks";

export const fetchTasks = createAsyncThunk("tasks/fetchTasks", async () => {
  const res = await axios.get(API_URL);
  return res.data.data;
});


export const createTask = createAsyncThunk("tasks/createTask", async (task) => {
  const res = await axios.post(API_URL, task);
  return res.data.data; 
});

// Delete a task
export const deleteTask = createAsyncThunk("tasks/deleteTask", async (id: string) => {
  await axios.delete(`${API_URL}/${id}`, {
    headers: { "x-custom-auth": "secure-delete" },
  });
  return id; 
});

const taskSlice = createSlice({
  name: "tasks",
  initialState: {
    items: [] ,
    loading: false,
    error: "",
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch tasks";
      })

      .addCase(createTask.fulfilled, (state, action) => {
        state.items.push(action.payload); // ✅ add new task
      })
      .addCase(deleteTask.fulfilled, (state, action) => {
        state.items = state.items.filter((t) => t.id !== action.payload);
      });
  },
});

export default taskSlice.reducer;

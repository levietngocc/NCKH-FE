import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Demo async thunk (replace API later)
export const fetchUsers = createAsyncThunk("users/fetch", async () => {
  // mock data; replace with axios.get('/api/users')
  return [
    { id: 1, name: "Ngọc Lê", email: "ngoc@example.com" },
    { id: 2, name: "Lan", email: "lan@example.com" },
  ];
});

const usersSlice = createSlice({
  name: "users",
  initialState: { list: [], status: "idle", error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => { state.status = "loading"; })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.list = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  }
});

export default usersSlice.reducer;

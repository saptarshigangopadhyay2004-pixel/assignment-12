import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Simulated login: any username + password with 4+ characters succeeds.
export const login = createAsyncThunk('auth/login', async ({ username, password }, { rejectWithValue }) => {
  await new Promise((r) => setTimeout(r, 600));
  if (!username?.trim() || (password || '').length < 4) {
    return rejectWithValue('Enter a username and a password of at least 4 characters.');
  }
  return { username: username.trim(), token: 'fake-token-' + Date.now() };
});

const authSlice = createSlice({
  name: 'auth',
  initialState: { user: null, status: 'idle', error: null },
  reducers: { logout(state) { state.user = null; state.status = 'idle'; state.error = null; } },
  extraReducers: (b) => {
    b.addCase(login.pending, (s) => { s.status = 'loading'; s.error = null; })
     .addCase(login.fulfilled, (s, { payload }) => { s.status = 'succeeded'; s.user = payload; })
     .addCase(login.rejected, (s, a) => { s.status = 'failed'; s.error = a.payload || a.error.message; });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
export const selectUser = (s) => s.auth.user;
export const selectIsAuthenticated = (s) => !!s.auth.user;

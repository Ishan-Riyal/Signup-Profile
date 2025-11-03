import { createSlice } from "@reduxjs/toolkit";

// Read stored auth state
const persisted = (() => {
  try {
    const raw = localStorage.getItem("auth");
    return raw ? JSON.parse(raw) : { user: null, token: null };
  } catch (e) {
    return { user: null, token: null };
  }
})();

const authSlice = createSlice({
  name: "auth",
  initialState: { user: persisted.user, token: persisted.token },
  reducers: {
    setAuth(state, action) {
      state.user = action.payload.user;
      state.token = action.payload.token;
    },
    clearAuth(state) {
      state.user = null;
      state.token = null;
    },
  },
});

export const { setAuth, clearAuth } = authSlice.actions;
export default authSlice.reducer;

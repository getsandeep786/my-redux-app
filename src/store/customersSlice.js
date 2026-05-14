import { createSlice } from "@reduxjs/toolkit";

const customersSlice = createSlice({
  name: "customers",          // name of this slice of state
  initialState: [],           // starts as empty array
  reducers: {
    // Each key here becomes an action AND a reducer case
    addCustomer: (state, action) => {
      state.unshift(action.payload); // RTK lets you "mutate" directly (uses Immer under the hood)
    },
    updateCustomer: (state, action) => {
      const index = state.findIndex((c) => c.id === action.payload.id);
      if (index !== -1) state[index] = action.payload;
    },
  },
});

// Export actions — components will dispatch these
export const { addCustomer, updateCustomer } = customersSlice.actions;

// Export reducer — the store will use this
export default customersSlice.reducer;
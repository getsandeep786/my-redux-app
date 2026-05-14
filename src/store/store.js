import { configureStore } from "@reduxjs/toolkit";
import customersReducer from "./customersSlice";

const store = configureStore({
    devTools: true, // Enable Redux DevTools Extension
    reducer: {
        customers: customersReducer,  // state.customers will be our array
    },
});

export default store;
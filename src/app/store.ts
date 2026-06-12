import { configureStore , combineReducers } from "@reduxjs/toolkit";
import { fileReducers } from "../features/file/fileSlice";
import { urlsreducers } from "../features/urls/urlsSlice";

export const store = configureStore({
  reducer: { filesSlice: fileReducers , urlsSlice:urlsreducers},
});

const rootReducer = combineReducers({});
export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;

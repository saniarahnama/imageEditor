import { createSlice } from "@reduxjs/toolkit";

interface UrlsState {
  urls: string[];
}
const initialState: UrlsState = {
  urls: [],
};
const urlsSlice = createSlice({
  name: "urls",
  initialState: initialState,
  reducers: {
    addUrl: (state, action) => {
      const newUrl = action.payload;
      state.urls.push(newUrl);
    },
    removeUrl: (state, action) => {
      const currentUrl = action.payload;
      state.urls = state.urls.filter((url) => url !== currentUrl);
      URL.revokeObjectURL(currentUrl);
    },
    revokAllUrls: (state) => {
      state.urls.forEach((url) => URL.revokeObjectURL(url));
      state.urls = [];
    },
  },
});


export const urlsActions = urlsSlice.actions;
export const urlsreducers = urlsSlice.reducer;
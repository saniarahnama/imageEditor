import { createSlice } from "@reduxjs/toolkit";
import { ImageFileInfo } from "../../types/types";

interface FilesState {
  multiFiles: ImageFileInfo[];
  singleFile: ImageFileInfo | null;
}

const filesInitialState: FilesState = {
  multiFiles: [],
  singleFile: null,
};

const fileSlice = createSlice({
  name: "files",
  initialState: filesInitialState,
  reducers: {
    addToFiles: (state, action) => {
      const newImage = action.payload;
      state.multiFiles.push(newImage);
    },
    removeFromFiles: (state, action) => {
      const id = action.payload;
      if (state.singleFile && state.singleFile.id === id) {
        state.singleFile = null;
      }
      const targetImg = state.multiFiles.find((file) => file.id === id);
      if (targetImg) {
        state.multiFiles = state.multiFiles.filter((file) => file.id !== id);
      } else {
        return;
      }
    },
    add: (state, action) => {
      const newImage = action.payload;
      state.singleFile = newImage;
    },

    changeUrl: (state, action) => {
      const { id } = action.payload;
      if (state.singleFile && state.singleFile.id === id) {
        const targetImg = state.singleFile;
        targetImg.imageURl = targetImg.imageAdjustments.cropUrl;
      }
      const targetImg = state.multiFiles.find((file) => file.id === id);
      if (targetImg) {
        targetImg.imageURl = targetImg.imageAdjustments.cropUrl;
      } else {
        return;
      }
    },
    changeAdjustments: (state, action) => {
      const { id, value, kind } = action.payload;
      if (state.singleFile && state.singleFile.id === id) {
        const targetImg = state.singleFile;
        if (kind === "brightness") {
          targetImg.imageAdjustments.brightness = value;
        } else if (kind === "saturation") {
          targetImg.imageAdjustments.saturation = value;
        } else if (kind === "cropUrl") {
          targetImg.imageAdjustments.cropUrl = value;
        } else if (kind === "horizontal") {
          targetImg.flip.horizontal = !targetImg.flip.horizontal;
        } else if (kind === "vertical") {
          targetImg.flip.vertical = !targetImg.flip.vertical;
        } else {
          targetImg.imageAdjustments.grayScale = value;
        }
      }
      const targetImg = state.multiFiles.find((file) => file.id === id);
      if (targetImg) {
        if (kind === "brightness") {
          targetImg.imageAdjustments.brightness = value;
        } else if (kind === "saturation") {
          targetImg.imageAdjustments.saturation = value;
        } else if (kind === "cropUrl") {
          targetImg.imageAdjustments.cropUrl = value;
        } else if (kind === "horizontal") {
          targetImg.flip.horizontal = !targetImg.flip.horizontal;
        } else if (kind === "vertical") {
          targetImg.flip.vertical = !targetImg.flip.vertical;
        } else {
          targetImg.imageAdjustments.grayScale = value;
        }
      } else {
        return;
      }
    },
    reset(state, action) {
      const id = action.payload;
      if (state.singleFile && state.singleFile.id === id) {
        const targetImg = state.singleFile;
        targetImg.flip = { horizontal: false, vertical: false };
        targetImg.imageAdjustments = {
          brightness: 100,
          saturation: 100,
          grayScale: 0,
          cropUrl: targetImg.imageURl!,
        };
      }
      const targetImg = state.multiFiles.find((file) => file.id === id);
      if (targetImg) {
        targetImg.flip = { horizontal: false, vertical: false };
        targetImg.imageAdjustments = {
          brightness: 100,
          saturation: 100,
          grayScale: 0,
          cropUrl: targetImg.imageURl!,
        };
      }
    },
  },
});

export const filesActions = fileSlice.actions;
export const fileReducers = fileSlice.reducer;

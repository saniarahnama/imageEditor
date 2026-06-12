import { combineReducers } from "@reduxjs/toolkit";


export const icons: Record<string, string> = {
  brightness:"/assets/icons/brightness-svgrepo-com.svg",
  crop:"/assets/icons/crop-simple-svgrepo-com.svg",
  flipHorizontal:"/assets/icons/flip-vertical-2-svgrepo-com.svg",
  flipVertical: "/assets/icons/flip-vertical-2-svgrepo-com.svg",
  saturation:"/assets/icons/saturation-svgrepo-com.svg",
  grayScale:"/assets/icons/image-square-duotone-svgrepo-com.svg",
  
};

export interface ImageAdjustments {
  brightness: number;
  saturation: number;
  grayScale: number;
  cropUrl: string;
}

export type crop = {
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  isDragging: boolean;
};
export type FlipState = {
  horizontal: boolean;
  vertical: boolean;
};
export interface ImageFileInfo {
  id: string;
  name:string;
  date:string;
  imageURl: string | null;
  flip: FlipState;
  imageAdjustments: ImageAdjustments;
}
const rootReducer = combineReducers({});
export type IRootState = ReturnType<typeof rootReducer>;

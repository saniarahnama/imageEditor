import React, { useRef, useState, useEffect } from "react";

import type { ImageFileInfo } from "../../../types/types";

interface Props{
  photo: ImageFileInfo;
  onAuthCrop: (url: string) => void;
}
const ImageCropper= ({ photo, onAuthCrop }:Props) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);

  const [crop, setCrop] = useState({
    startX: 0,
    startY: 0,
    endX: 0,
    endY: 0,
    isDragging: false,
  });

  useEffect(() => {
    if (!photo.imageURl) return;
    const img = new Image();
    img.src = photo.imageURl;
    img.onload = () => {
      imageRef.current = img;
      const canvas = canvasRef.current!;
      const ctx = canvas.getContext("2d")!;
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);
    };
  }, [photo.imageURl]);

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const scaleX = canvasRef.current!.width / rect.width;
    const scaleY = canvasRef.current!.height / rect.height;

    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;

    setCrop({
      startX: x,
      startY: y,
      endX: x,
      endY: y,
      isDragging: true,
    });
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!crop.isDragging) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const scaleX = canvasRef.current!.width / rect.width;
    const scaleY = canvasRef.current!.height / rect.height;

    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;

    setCrop((prev) => ({ ...prev, endX: x, endY: y }));
  };

  const handleMouseUp = () => {
    if (!crop.isDragging) return;
    setCrop((prev) => ({ ...prev, isDragging: false }));
    drawSelection();
  };

  const drawSelection = () => {
    const img = imageRef.current;
    const canvas = canvasRef.current;
    if (!img || !canvas) return;

    const ctx = canvas.getContext("2d")!;
    ctx.clearRect(0, 0, img.width, img.height);
    ctx.drawImage(img, 0, 0);

    const x = Math.min(crop.startX, crop.endX);
    const y = Math.min(crop.startY, crop.endY);
    const w = Math.abs(crop.endX - crop.startX);
    const h = Math.abs(crop.endY - crop.startY);

    ctx.strokeStyle = "red";
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, w, h);
    ctx.fillStyle = "rgba(195, 175, 175, 0.2)";
    ctx.fillRect(x, y, w, h);
  };

  const handleCrop = () => {
    const img = imageRef.current;
    const canvas = canvasRef.current;
    if (!img || !canvas) return;

    const x = Math.min(crop.startX, crop.endX);
    const y = Math.min(crop.startY, crop.endY);
    const width = Math.abs(crop.endX - crop.startX);
    const height = Math.abs(crop.endY - crop.startY);

    if (width === 0 || height === 0) return;

    const newCanvas = document.createElement("canvas");
    const ctx = newCanvas.getContext("2d")!;
    newCanvas.width = width;
    newCanvas.height = height;

    ctx.drawImage(img, x, y, width, height, 0, 0, width, height);

    const croppedUrl = newCanvas.toDataURL("image/png");
    onAuthCrop(croppedUrl);
  };

  return (
    <div className="canvasContainer">
      <canvas
        ref={canvasRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        style={{
          cursor: crop.isDragging ? "crosshair" : "default",
          filter: `
      brightness(${photo.imageAdjustments.brightness}%)
      saturate(${photo.imageAdjustments.saturation}%)
      grayscale(${photo.imageAdjustments.grayScale}%)
      
    `,
          transform: `
      scaleX(${photo.flip.horizontal ? -1 : 1})
      scaleY(${photo.flip.vertical ? -1 : 1})
    `,
        }}
      />
      <div className="btn">
        <button onClick={handleCrop}>کراپ</button>
      </div>
    </div>
  );
};

export default ImageCropper;

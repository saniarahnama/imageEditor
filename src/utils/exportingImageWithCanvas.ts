import { ImageAdjustments } from "../types/types";
import { FlipState } from "../types/types";

interface exportProps {
  imageUrl: string;
  adjustments: ImageAdjustments;
  flip: FlipState;
  name: string;
}
const exportImageWithCanvas = ({
  imageUrl,
  adjustments,
  flip,
  name,
}: exportProps) => {
  return new Promise<void>((resolve, reject) => {
    const img = new Image();

    img.crossOrigin = "anonymous";
    img.src = imageUrl;

    img.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");

      if (!ctx) {
        reject("Canvas context not supported");
        return;
      }

      canvas.width = img.width;
      canvas.height = img.height;

      ctx.save();

      if (flip.horizontal) {
        ctx.translate(canvas.width, 0);
        ctx.scale(-1, 1);
      }

      if (flip.vertical) {
        ctx.translate(0, canvas.height);
        ctx.scale(1, -1);
      }

      ctx.filter = `
        brightness(${adjustments.brightness}%)
        saturate(${adjustments.saturation}%)
        grayscale(${adjustments.grayScale}%)
      `;

      ctx.drawImage(img, 0, 0);

      ctx.restore();

      canvas.toBlob((blob) => {
        if (!blob) {
          reject("Failed to export image");
          return;
        }

        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${name}.png`;
        a.click();

        URL.revokeObjectURL(url);
        resolve();
      }, "image/png");
    };

    img.onerror = () => reject("Failed to load image");
  });
};
export default exportImageWithCanvas;

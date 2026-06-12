import { useState, useRef, useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../app/hooks";

import PhotosList from "./modules/PhotosList";

import { filesActions } from "../features/file/fileSlice";
import { urlsActions } from "../features/urls/urlsSlice";
import exportImageWithCanvas from "../utils/exportingImageWithCanvas";

import type { ImageFileInfo } from "../types/types";

const UploadMultyPhotos = () => {
  
  const dispatch = useAppDispatch();

  const multiFiles = useAppSelector((state) => state.filesSlice.multiFiles);

  const [isDownloading, setIsDownloading] = useState<boolean>(false);
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      dispatch(urlsActions.revokAllUrls());
    };
  }, [dispatch]);

  // managing files
  const handleDownload = async () => {
    if (multiFiles.length <= 0 || isDownloading) return;
    setIsDownloading(true);
    try {
      await Promise.all(
        multiFiles.map(async (file: ImageFileInfo) => {
          await exportImageWithCanvas({
            imageUrl: file.imageURl!,
            adjustments: file.imageAdjustments,
            flip: file.flip,
            name: file.name,
          });
        }),
      );
    } finally {
      setIsDownloading(false);
    }
  };

  const handleAddFile = (file: File | undefined) => {
    const id = crypto.randomUUID();

    if (file) {
      const objectUrl = URL.createObjectURL(file);
      dispatch(urlsActions.addUrl(objectUrl));
      const lastModifiedDateObject = new Date(file.lastModified);

      const newImageInfo: ImageFileInfo = {
        id,
        name: file.name,
        date: lastModifiedDateObject.toISOString(),
        imageURl: objectUrl,
        flip: { horizontal: false, vertical: false },
        imageAdjustments: {
          brightness: 100,
          saturation: 100,
          grayScale: 0,
          cropUrl: objectUrl,
        },
      };

      dispatch(filesActions.addToFiles(newImageInfo));
    } else {
      dispatch(filesActions.removeFromFiles(id));
    }
  };

  const handleRemoveFile = (fileId: string) => {
    const file = multiFiles.find((file: ImageFileInfo) => file.id === fileId);
    if (file && file.imageURl) {
      dispatch(urlsActions.removeUrl(file.imageURl));
    }
    dispatch(filesActions.removeFromFiles(fileId));
  };

  const handleSelectedPicture = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const files = event.target.files;
    if (!files) return;

    Array.from(files).forEach((file) => {
      handleAddFile(file);
    });
  };

  // drag  and drop funcyions
  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) return;
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (!files) return;

    Array.from(files).forEach((file) => {
      handleAddFile(file);
    });
  };

  return (
    <div className="outerContainer">
      {multiFiles.length > 0 && (
        <button onClick={handleDownload}>ذخیره</button>
      )}

      <div
        className={` dropZone ${isDragging ? "dragOver" : ""} ${multiFiles.length > 0 ? "autoGridLayout" : ""}`}
        onClick={handleClick}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {multiFiles.length > 0 && (
          <PhotosList multyFiles={multiFiles} onDelete={handleRemoveFile} />
        )}
        {multiFiles.length <= 0 && <p>تصاویر را انتخاب کنید</p>}
        <input
          type="file"
          onChange={handleSelectedPicture}
          accept=".jpeg,.png,.jpg"
          ref={fileInputRef}
          className="disVisible"
          multiple
        />
      </div>
    </div>
  );
};

export default UploadMultyPhotos;

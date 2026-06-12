import { useState, useEffect, useRef } from "react";
import { useAppDispatch, useAppSelector } from "../app/hooks";

import PhotoFrame from "./layout/PhotoFrame";
import Modal from "./modules/Modal";
import EditPhoto from "./elements/EditPhoto";

import { filesActions } from "../features/file/fileSlice";
import exportImageWithCanvas from "../utils/exportingImageWithCanvas";

import type { ImageFileInfo } from "../types/types";
import FileNameInput from "./elements/FileNameInput";

const UploadSinglePhoto = () => {
  const dispatch = useAppDispatch();

  const currentPhotoInfo = useAppSelector(
    (state) => state.filesSlice.singleFile,
  );

  const fileInputRef = useRef<HTMLInputElement>(null);

  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [isDownloading, setIsDownloading] = useState<boolean>(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  // manging file
  const handleDelete = () => {
    dispatch(filesActions.removeFromFiles(currentPhotoInfo.id));

    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
      setPreviewUrl(null);
    }
  };

  const handleDownload = async () => {
    if (!currentPhotoInfo || isDownloading) return;
    setIsDownloading(true);
    try {
      await exportImageWithCanvas({
        imageUrl: currentPhotoInfo.imageURl!,
        adjustments: currentPhotoInfo.imageAdjustments,
        flip: currentPhotoInfo.flip,
        name: currentPhotoInfo.name,
      });
    } catch (error) {
    } finally {
      setIsDownloading(false);
    }
  };

  const handleFile = (file: File | undefined) => {
    const id = crypto.randomUUID();
    if (file) {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }

      const objectUrl = URL.createObjectURL(file);
      const lastModifiedDateObject = new Date(file.lastModified);

      setPreviewUrl(objectUrl);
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

      dispatch(filesActions.add(newImageInfo));
      setIsModalOpen(true);
    } else {
      dispatch(filesActions.removeFromFiles(id));
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
        setPreviewUrl(null);
      }
    }
  };

  const handleSaveChanges = () => {
    dispatch(filesActions.changeUrl({ id: currentPhotoInfo.id }));
    setIsModalOpen(false);
  };

  const handleSelectedPicture = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    handleFile(file);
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
    const file = e.dataTransfer.files?.[0];
    handleFile(file);
  };

  let content = (
    <>
      <label htmlFor="file-upload" className="selectLabel">
        تصویر را انتخاب کنید
      </label>
      <input
        id="file-upload"
        className="input"
        type="file"
        onChange={handleSelectedPicture}
        accept=".jpeg, .png, .jpg"
        ref={fileInputRef}
      />
    </>
  );

  if (currentPhotoInfo) {
    content = (
      
        <div className="photoLayout">
          <FileNameInput name={currentPhotoInfo.name}/>
          <PhotoFrame
            id={currentPhotoInfo.id}
            handleDeletingSelectedPhoto={handleDelete}
            fromUploadBox={false}
          />
          
        </div>
      
    );
  }

  return (
    <div className="uploadFieldContainer">
      {isModalOpen && (
        <Modal
          isOpen={isModalOpen}
          onClose={() => {
            dispatch(filesActions.reset(currentPhotoInfo.id));
            setIsModalOpen(false);
          }}
        >
          <EditPhoto onSave={handleSaveChanges} id={currentPhotoInfo.id} />
        </Modal>
      )}
      {currentPhotoInfo && (
        <div className="actionContent">
          <div>
            <button onClick={handleDownload}>ذخیره</button>
          </div>
        </div>
      )}
      <div
        className={`dropZone-field  ${isDragging ? "dragOver" : ""}`}
        onClick={handleClick}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {content}
      </div>
    </div>
  );
};
export default UploadSinglePhoto;

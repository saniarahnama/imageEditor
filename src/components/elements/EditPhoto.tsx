import { useState } from "react";
import { useAppDispatch, useAppSelector } from "../../app/hooks";


import ScaleBar from "./editingTools/ScaleBar";
import EditingItemsIconsList from "../modules/EditingItemsIconsList";
import ImageCropper from "./editingTools/ImageCropper";

import { filesActions } from "../../features/file/fileSlice";

import { editOptions } from "../../constant/edite";

import type { ImageFileInfo } from "../../types/types";

interface Props {
  id: string;
  onSave: () => void;
}
const EditPhoto = ({
  id: selectedPictureId,
  onSave: handleSavingPicture,
}: Props) => {
  
  const dispatch = useAppDispatch();

  const photo = useAppSelector((state) => {
    if (state.filesSlice.singleFile) {
      if (state.filesSlice.singleFile.id === selectedPictureId) {
        return state.filesSlice.singleFile;
      }
    }
    return state.filesSlice.multiFiles.find(
      (file: ImageFileInfo) => file.id === selectedPictureId,
    );
  });

  const [section, setSection] = useState<string>("");

  const handleEditing = (editingType: string) => {
    setSection(editingType);
    if (editingType === "flipVertical") {
      dispatch(
        filesActions.changeAdjustments({ kind: "vertical", id: photo.id }),
      );
    } else if (editingType === "flipHorizontal") {
      dispatch(
        filesActions.changeAdjustments({ kind: "horizontal", id: photo.id }),
      );
    }
  };

  const handleSave = () => {
    handleSavingPicture();
  };

  const handleAuthorCrop = (url: string) => {
    dispatch(
      filesActions.changeAdjustments({
        id: photo.id,
        kind: "cropUrl",
        value: url,
      }),
    );
  };

  let content: React.ReactNode = null;

  if (
    section === "brightness" ||
    section === "saturation" ||
    section === "grayScale"
  ) {
    const editOption = editOptions.find((editOption) => editOption === section);
    content = (
      <ScaleBar
        label={editOption!}
        value={photo.imageAdjustments[editOption!]}
        onChange={(value) => {
          dispatch(
            filesActions.changeAdjustments({
              value,
              kind: editOption,
              id: photo.id,
            }),
          );
        }}
      />
    );
  }

  return (
    <div className="card">
      <div className="btnDiv">
        <span>
          <button onClick={handleSave}>ثبت</button>
        </span>
      </div>

      <div className="imgBox">
        {section === "crop" ? (
          <ImageCropper photo={photo} onAuthCrop={handleAuthorCrop} />
        ) : (
          <img
            style={{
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
            src={photo.imageAdjustments.cropUrl}
            alt="selcted"
          />
        )}
      </div>
      <section>{content}</section>
      <EditingItemsIconsList onSelectOption={handleEditing} />
    </div>
  );
};
export default EditPhoto;

import { useCallback, useState, useRef } from "react";
import { useAppDispatch, useAppSelector } from "../../app/hooks";


import Modal from "../modules/Modal";
import EditPhoto from "../elements/EditPhoto";
import PhotoDetail from "../elements/PhotoDetail";
import Menu from "../modules/Menu";

import { filesActions } from "../../features/file/fileSlice";

import { menuItems } from "../../constant/edite";
import type { ImageFileInfo } from "../../types/types";

interface Props {
  id: string;
  handleDeletingSelectedPhoto:(id:string)=>void
  fromUploadBox?: boolean;
}

const PhotoFrame = ({ id: selectedPhotoId ,handleDeletingSelectedPhoto , fromUploadBox=true}: Props) => {
  const dispatch = useAppDispatch();

  const photoInfo = useAppSelector((state) => {
    if (state.filesSlice.singleFile) {
      if (state.filesSlice.singleFile.id === selectedPhotoId) {
        return state.filesSlice.singleFile;
      }
    }
    return state.filesSlice.multiFiles.find(
      (file: ImageFileInfo) => file.id === selectedPhotoId,
    );
  });

  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [modalContent, setModalContent] = useState<string>("selection");

  const moreOptionsBtnRef = useRef<HTMLButtonElement>(null);

  const switchModal = useCallback(() => {
    setIsModalOpen((prev) => !prev);
    setModalContent("selection");
  }, []);

  const saveChanges = useCallback(() => {
    dispatch(filesActions.changeUrl({ id: selectedPhotoId }));
    switchModal();
  }, [dispatch, selectedPhotoId, switchModal]);

  const handleDeletPhoto=()=>{
    handleDeletingSelectedPhoto(selectedPhotoId);
  }

  const handleSelectOption = (option: string) => {
    setModalContent(option);
  };

  const handleMenuItemClick = (itemValue: string) => {
    if (itemValue === "edit") {
      handleSelectOption("edit");
      setIsModalOpen(true);
    } else if (itemValue === "detail") {
      handleSelectOption("detail");
      setIsModalOpen(true);
    }
    setIsMenuOpen(false);
  };

  const handleToggleMenu = useCallback(() => {
    setIsMenuOpen((prev) => !prev);
  }, []);

  let content = null;
  if (modalContent === "edit") {
    content = <EditPhoto id={photoInfo.id} onSave={saveChanges} />;
  }
  if (modalContent === "detail") {
    content = <PhotoDetail name={photoInfo.name} date={photoInfo.date} />;
  }

  return (
    <div className="frame">
      {content && (
        <Modal
          isOpen={isModalOpen}
          onClose={() => {
            switchModal();
            dispatch(filesActions.reset(selectedPhotoId));
          }}
        >
          {content}
        </Modal>
      )}

      <div className="button-container">
         <button
          className="deleteBtn"
          type="button"
          onClick={handleDeletPhoto}
        >
          ×
        </button>
        <button
          ref={moreOptionsBtnRef}
          className="moreOptionsBtn"
          type="button"
          onClick={handleToggleMenu}
        >
          ⋮
        </button>
      </div>
      <Menu
        isOpen={isMenuOpen}
        anchorRef={moreOptionsBtnRef}
        onClose={() => setIsMenuOpen(false)}
        onMenuItemClick={handleMenuItemClick}
        menuItems={menuItems}
      />
      <div className="photoFrame" onClick={switchModal}>
        <img
          src={photoInfo.imageURl!}
          alt="selected imag"
          style={{
            filter: `
      brightness(${photoInfo.imageAdjustments.brightness}%)
      saturate(${photoInfo.imageAdjustments.saturation}%)
      grayscale(${photoInfo.imageAdjustments.grayScale}%)
      
    `,
            transform: `
      scaleX(${photoInfo.flip.horizontal ? -1 : 1})
      scaleY(${photoInfo.flip.vertical ? -1 : 1})
    `,
          }}
        />
        {fromUploadBox && <input value={photoInfo.name} readOnly={true} /> }
      </div>
      
    </div>
  );
};
export default PhotoFrame;

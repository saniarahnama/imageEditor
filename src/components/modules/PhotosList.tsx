import PhotoListItem from "../elements/PhotoListItem";

import type {ImageFileInfo} from "../../types/types";

interface PhotosListProps {
  multyFiles: ImageFileInfo[];
  onDelete: (id: string) => void;
}
const PhotosList = ({
  multyFiles: images,
  onDelete: handleDeletingSelectedPhoto,
}: PhotosListProps) => {
  return (
    <>
      {images.map((file: ImageFileInfo) => (
        <PhotoListItem
          key={file.id}
          id={file.id}
          onDelete={handleDeletingSelectedPhoto}
        />
      ))}
    </>
  );
};
export default PhotosList;


import PhotoFrame from "../layout/PhotoFrame";

interface Props {
  id: string;
  onDelete: (id: string) => void;
}

const PhotoListItem = ({
  id: slectedPictureId,
  onDelete: handleDeletingSelectedPhoto,
}: Props) => {

  
  return (
    <div className="box">
      
      <PhotoFrame id={slectedPictureId} handleDeletingSelectedPhoto={handleDeletingSelectedPhoto}/>
    </div>
  );
};
export default PhotoListItem;

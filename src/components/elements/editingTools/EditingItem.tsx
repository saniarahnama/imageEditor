
import  { icons } from "../../../types/types";

interface Props {
  onClick: (EditType: string) => void;
  editType: string;
}

const EditingItem = ({ onClick, editType }: Props) => {

  const handleEditing = () => {
    onClick(editType);
  };

  const returnSvgSrc = () => {
    return icons[editType] || "/assets/icons/loading-svgrepo-com.svg";
  };

  return (
    <div onClick={handleEditing} className="editingItem">
      <img
        className={`img ${editType === "flipVertical" ? "flipVertical" : ""}`}
        src={returnSvgSrc()}
        alt={editType}
      />
    </div>
  );
};

export default EditingItem;

import EditingItem from "../elements/editingTools/EditingItem";

import { editOptions } from "../../constant/edite";

interface EditingItemProps {
  onSelectOption: (editingOption: string) => void;
}
const EditingItemsIconsList = ({
  onSelectOption: handleSelectiongEditOption,
}: EditingItemProps) => {
  
  return (
    <div className="iconsList">
      {editOptions.map((editOption) => (
        <EditingItem
          key={editOption}
          editType={editOption}
          onClick={handleSelectiongEditOption}
        />
      ))}
    </div>
  );
};

export default EditingItemsIconsList;

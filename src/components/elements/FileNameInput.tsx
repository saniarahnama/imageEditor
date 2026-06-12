
interface Props {
  name: string;
}

const FileNameInput = ({ name }: Props) => {
  return (
    <div className="input-with-icon">
     
      <img
        src="assets/icons/download.svg"
        alt="Edit Icon"
        className="svg-icon-img"
      />
      <input value={name} readOnly={true} className="photo-name-input" />
    </div>
  );
};

export default FileNameInput;

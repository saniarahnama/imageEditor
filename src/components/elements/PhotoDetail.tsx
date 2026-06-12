
interface Props{
  name: string; date: string 
}
const PhotoDetail= ({name:photoName , date:uploadingDate}:Props) => {
  
  return (
    <div className="detailDiv">
      <h1>{photoName}</h1>
      <p>{uploadingDate}</p>
    </div>
  );
};
export default PhotoDetail;

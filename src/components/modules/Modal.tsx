
interface ModalProps{
  children: React.ReactNode , onClose:() => void , isOpen:boolean
}
const Modal= ({children , onClose , isOpen}:ModalProps) => {
  
  if(!isOpen){
    return null;
  }
  return (
    <div className="modalMainDiv">
      <div onClick={onClose} className="backdrop"></div>
      <dialog open className="modalContent">
        {children}
      </dialog>
    </div>
  );
};
export default Modal;

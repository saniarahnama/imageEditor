import React, { useRef, useEffect } from "react";

interface Props {
  isOpen: boolean;
  anchorRef: React.RefObject<HTMLButtonElement>;
  onClose: () => void;
  onMenuItemClick: (item: string) => void;
  menuItems: { label: string; value: string }[];
}

const Menu = ({
  isOpen,
  anchorRef,
  onClose,
  onMenuItemClick,
  menuItems,
}: Props) => {
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isOpen &&
        menuRef.current &&
        !menuRef.current.contains(event.target as Node) &&
        anchorRef.current &&
        !anchorRef.current.contains(event.target as Node)
      ) {
        onClose();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, anchorRef, onClose]);

  if (!isOpen) return null;

  return (
    <div
      ref={menuRef}
      className="menu-dropdown"
      style={{
        top: anchorRef.current ? anchorRef.current.offsetHeight + 5 : "auto",
      }}
    >
      {menuItems.map((item) => (
        <div
          key={item.value}
          className="menu-item"
          onClick={() => {
            onMenuItemClick(item.value);
            onClose();
          }}
        >
          {item.label}
        </div>
      ))}
    </div>
  );
};

export default Menu;

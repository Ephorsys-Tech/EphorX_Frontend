
import { useEffect, useRef, useState } from "react";
import { MoreVertical, Eye, Pencil, Trash2 } from "lucide-react";

export default function AmbassadorActionMenu({
  onView,
  onEdit,
  onDelete,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener(
        "mousedown",
        handleOutsideClick
      );
    };
  }, []);

  const handleAction = (callback) => {
    setIsOpen(false);
    callback?.();
  };

  return (
    <div className="relative inline-block" ref={menuRef}>
      {/* Three-dot button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="rounded-lg p-2 text-slate-500 transition cursor-pointer hover:bg-slate-100 hover:text-slate-800"
        aria-label="Open actions"
        aria-expanded={isOpen}
      >
        <MoreVertical size={20} />
      </button>

      {/* Dropdown menu */}
      {isOpen && (
        <div className="absolute right-9 -top-7 z-50 mt-2 w-28 overflow-hidden rounded-lg border border-slate-200 bg-white py-1 shadow-xl">
          {/* View */}
          {/* <button
            type="button"
            onClick={() => handleAction(onView)}
            className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-600"
          >
            <Eye size={16} />
            <span>View</span>
          </button> */}

          {/* Edit */}
          <button
            type="button"
            onClick={() => handleAction(onEdit)}
            className="flex w-full items-center gap-3 px-4 pt-3 text-sm text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-600 cursor-pointer"
          >
            <Pencil size={16} />
            <span>Edit</span>
          </button>

          {/* Delete */}
          <button
            type="button"
            onClick={() => handleAction(onDelete)}
            className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-red-600 transition hover:bg-red-50 cursor-pointer"
          >
            <Trash2 size={16} />
            <span>Delete</span>
          </button>
        </div>
      )}
    </div>
  );
}

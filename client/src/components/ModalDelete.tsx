import { MdDelete } from "react-icons/md";
import { useRef } from "react";
import { useTeam } from "../context/TeamContext";
import { IoMdAlert } from "react-icons/io";

type ModalProps = {
  idTeam: number;
};

export function ModalDeleteTeam({ idTeam }: ModalProps) {
  const { deleteTeam } = useTeam();

  const modalRef = useRef<HTMLDialogElement>(null);

  const openModal = () => {
    modalRef.current?.showModal();
  };

  const closeModal = () => {
    modalRef.current?.close();
  };

  const handleDelete = async () => {
    try {
      await deleteTeam(idTeam);
      closeModal();
    } catch (error) {
      console.error("Error deleting team:", error);
    }
  };

  return (
    <>
      <button
        type="button"
        className="btn btn-circle btn-error hover:bg-red-600 border-red-600"
        onClick={openModal}
      >
        <MdDelete className="text-xl text-white" />
      </button>

      <dialog ref={modalRef} className="modal">
        <div className="modal-box">
          <div className="flex items-center gap-2">
            <span className="text-5xl text-red-600">
              <IoMdAlert />
            </span>
            <h3 className="font-bold text-2xl text-red-600">Attention!</h3>
          </div>

          <p className="py-4 text-lg">
            Are you sure you want to delete this item?
          </p>

          <div className="modal-action">
            <button
              type="button"
              className="btn btn-accent"
              onClick={handleDelete}
            >
              Confirm
            </button>
            <button type="button" className="btn" onClick={closeModal}>
              Close
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}

import { FaCheckCircle } from "react-icons/fa";

type ModalSuccessProps = {
  buttonName: string;
  title: string;
  description: string;
  open: boolean;
  onClose: () => void;
  buttonType: "submit" | "button";
};

export function ModalSuccess({
  buttonName,
  title,
  description,
  open,
  onClose,
  buttonType,
}: ModalSuccessProps) {
  return (
    <>
      <button
        type={buttonType}
        className="btn btn-primary  hover:bg-teal-700 text-xl h-15 rounded-4xl"
      >
        {buttonName}
      </button>

      {open && (
        <dialog open={open} className="modal">
          <div className="modal-box">
            <div className="flex items-center gap-2">
              <span className="text-5xl text-emerald-700">
                <FaCheckCircle />
              </span>
              <h3 className="font-bold text-2xl text-emerald-700">{title}</h3>
            </div>

            <p className="py-4 text-lg">{description}</p>

            <div className="modal-action">
              <button type="button" className="btn" onClick={onClose}>
                Close
              </button>
            </div>
          </div>
        </dialog>
      )}
    </>
  );
}

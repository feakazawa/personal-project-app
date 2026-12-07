import { Link } from "react-router";
import { IoArrowBackCircleOutline } from "react-icons/io5";

export function BackToTeams() {
  return (
    <>
      <Link
        to={"/teams"}
        className="flex items-center gap-2 mt-5 ml-5 hover:text-slate-500"
      >
        <span>
          <IoArrowBackCircleOutline className="text-4xl" />
        </span>
        <span className="text-xl">Back</span>
      </Link>
    </>
  );
}

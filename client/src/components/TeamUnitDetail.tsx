import { Link } from "react-router";
import { MdEdit } from "react-icons/md";
import { ModalDeleteTeam } from "./ModalDelete";

type TeamUnitDetailProps = {
  idTeam: number;
  building: string;
  roomType: string;
  unit: string;
  startTime?: string;
  endTime?: string;
  totalTime?: string;
  note?: string;
};

export function TeamUnitDetail({
  idTeam,
  building,
  roomType,
  unit,
  note,
  startTime,
  endTime,
  totalTime,
}: TeamUnitDetailProps) {
  return (
    <div className="flex bg-gray-100 justify-between items-center py-3 px-5 mb-4 rounded-4xl">
      <div className="flex gap-5">
        <p>{building}</p>
        <p>{roomType}</p>
        <p className="font-bold">{unit}</p>
        <p>{note}</p>

        <div className="flex gap-2">
          <span className="font-bold text-zinc-500">Start:</span>
          <p>{startTime}</p>
        </div>

        <div className="flex gap-2">
          <span className="font-bold text-zinc-500">End:</span>
          <p>{endTime}</p>
        </div>

        <div className="flex gap-2">
          <span className="font-bold text-zinc-500">Total:</span>
          <p>{totalTime}</p>
        </div>
      </div>

      {/* implement later (version 2) */}
      {/* <div className="flex gap-4">
        <Toggle />
        <span>is clean</span>
      </div> */}

      <div className="flex gap-5">
        <Link
          to={`/teams/edit/${idTeam}`}
          onClick={(e) => e.stopPropagation()}
          className="btn btn-circle btn-primary hover:bg-sky-700 hover:border-sky-700"
        >
          <MdEdit className="text-xl " />
        </Link>

        <ModalDeleteTeam idTeam={idTeam} />
      </div>
    </div>
  );
}

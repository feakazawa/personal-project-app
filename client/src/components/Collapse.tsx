import type { TeamUnit } from "../context/TeamContext";
import { TeamUnitDetail } from "./TeamUnitDetail";

type CollapseProps = {
  team: string;
  units: TeamUnit[];
};

export function Collapse({ team, units }: CollapseProps) {
  return (
    <div className="collapse bg-base-100 border border-base-300">
      <input type="checkbox" />

      <div className="collapse-title">
        <h2 className="font-semibold text-xl">{team}</h2>
      </div>

      <div className="collapse-content">
        {units.map((item) => (
          <TeamUnitDetail
            key={item.idTeam}
            idTeam={item.idTeam}
            building={item.building}
            roomType={item.roomType}
            unit={item.unit}
            note={item.notes}
            startTime={item.startTime}
            endTime={item.endTime}
            totalTime={item.totalTime}
          />
        ))}
      </div>
    </div>
  );
}

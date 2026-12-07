import { Link } from "react-router";
import { Calendar } from "../components/Calendar";
import { Collapse } from "../components/Collapse";
import { useEffect } from "react";
import { useTeam, type Team } from "../context/TeamContext";

export function CleaningTeams() {
  const { teams, selectedDate, setSelectedDate, getAllTeams } = useTeam();

  useEffect(() => {
    getAllTeams();
  }, [selectedDate]);

  const groupedTeams = teams.reduce((acc: Team[], item) => {
    const teamName = item.name2
      ? `${item.name1} and ${item.name2}`
      : `${item.name1}`;

    let team = acc.find((t) => t.team === teamName);

    if (!team) {
      team = {
        idTeam: item.idTeam,
        team: teamName,
        units: [],
      };

      acc.push(team);
    }

    team.units.push({
      idTeam: item.idTeam,
      scheduleDate: item.scheduleDate,
      building: item.building,
      roomType: item.roomType,
      unit: item.unit,
      notes: item.notes,
      startTime: item.startTime,
      endTime: item.endTime,
      totalTime: item.totalTime,
    });

    return acc;
  }, []);

  return (
    <div className="p-10">
      <div className="flex justify-between ">
        <h1 className="text-4xl font-bold">Cleaning Teams</h1>
        <Link
          to={"/teams/create"}
          className="bg-teal-600 text-white p-3 font-bold rounded-md hover:bg-gray-600"
        >
          Add new team
        </Link>
      </div>

      <div className="grid grid-cols-[0.25fr_0.5fr]">
        <aside>
          <Calendar selected={selectedDate} onDateChange={setSelectedDate} />
        </aside>

        <section className="flex flex-col gap-4">
          {groupedTeams.map((item) => (
            <Collapse key={item.idTeam} team={item.team} units={item.units} />
          ))}
        </section>
      </div>
    </div>
  );
}

export function formatDate(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

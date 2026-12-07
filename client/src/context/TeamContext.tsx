import {
  createContext,
  useCallback,
  useContext,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";

export type TeamData = {
  idTeam: number;
  scheduleDate: string;
  name1: string;
  name2: string;
  building: string;
  roomType: string;
  unit: string;
  startTime?: string;
  endTime?: string;
  totalTime?: string;
  notes?: string;
};

export type TeamUnit = {
  idTeam: number;
  scheduleDate: string;
  building: string;
  roomType: string;
  unit: string;
  startTime?: string;
  endTime?: string;
  totalTime?: string;
  notes?: string;
};

export type Team = {
  idTeam: number;
  team: string;
  units: TeamUnit[];
};

export type CreateTeam = {
  scheduleDate: string;
  name1: string;
  name2: string;
  building: string;
  roomType: string;
  unit: string;
  startTime: string;
  endTime: string;
  totalTime: string;
  notes: string;
};

type TeamContextProps = {
  teams: TeamData[];
  team: TeamData;
  setTeam: Dispatch<SetStateAction<TeamData>>; //Dispatch<SetStateAction<TeamData>> atualiza o estado passando um objeto diretamente (setTeam({...team, scheduleDate: "2026-12-04"})) ou usa o estado anterior (setTeam((prev) => ({...prev, scheduleDate: "2026-12-04",})))
  selectedDate: Date;
  setSelectedDate: (date: Date) => void;
  getAllTeams: () => void;
  getTeam: (id: number) => Promise<void>;
  createTeam: (team: CreateTeam) => void;
  editTeam: (team: TeamData) => void;
  deleteTeam: (idTeam: number) => void;
};

const TeamContext = createContext<TeamContextProps | undefined>(undefined);

export const TeamProvider = ({ children }: { children: ReactNode }) => {
  const [teams, setTeams] = useState<TeamData[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());

  const initialTeam = {
    idTeam: 0,
    scheduleDate: "",
    name1: "",
    name2: "",
    building: "",
    roomType: "",
    unit: "",
    startTime: "",
    endTime: "",
    totalTime: "",
    notes: "",
  };

  const [team, setTeam] = useState<TeamData>(initialTeam);

  const getAllTeams = async () => {
    const date = formatDate(selectedDate);

    const response = await fetch(
      `${import.meta.env.VITE_GET_ALL_TEAMS}/?scheduleDate=${date}`,
    );

    if (!response.ok) {
      throw new Error("Error getting all teams");
    }

    const result = await response.json();

    const teams: TeamData[] = result.results.map((item: any) => ({
      idTeam: item.id_team,
      scheduleDate: item.schedule_date,
      name1: item.name1,
      name2: item.name2,
      building: item.building,
      roomType: item.room_type,
      unit: item.unit,
      notes: item.notes,
      startTime: item.start_time,
      endTime: item.end_time,
      totalTime: item.total_time,
    }));

    setTeams(teams);
  };

  const getTeam = useCallback(
    async (id: number) => {
      try {
        const date = formatDate(selectedDate);

        const response = await fetch(
          `${import.meta.env.VITE_GET_TEAM}/${id}?scheduleDate=${date}`,
        );

        if (!response.ok) {
          throw new Error(`Error fetching team ${id}`);
        }

        const result = await response.json();

        const item = result.results[0];

        const selectedTeam: TeamData = {
          idTeam: item.id_team,
          scheduleDate: date,
          name1: item.name1,
          name2: item.name2,
          building: item.building,
          roomType: item.room_type,
          unit: item.unit,
          startTime: item.start_time,
          endTime: item.end_time,
          totalTime: item.total_time,
          notes: item.notes,
        };

        setTeam(selectedTeam);

        if (!item) {
          throw new Error(`Team ${id} not found`);
        }
      } catch (error) {
        console.error("Error getting team:", error);
        throw error;
      }
    },
    [selectedDate],
  );

  const createTeam = async (team: CreateTeam) => {
    const response = await fetch(`${import.meta.env.VITE_CREATE_TEAM}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(team),
    });

    if (!response.ok) {
      throw new Error(
        `Error creating team: ${response.status} - ${response.statusText}`,
      );
    }

    const result = await response.json();

    setTeams((prev) => [...prev, result]);
  };

  const editTeam = async (team: TeamData) => {
    const response = await fetch(
      `${import.meta.env.VITE_EDIT_TEAM}/${team.idTeam}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(team),
      },
    );

    if (!response.ok) {
      throw new Error(
        `Error editing team ${team.idTeam}: ${response.status} - ${response.statusText}`,
      );
    }

    const result = await response.json();

    const item = result.results;

    if (!item) {
      throw new Error("Updated team was not returned by the backend");
    }
    const updatedTeam: TeamData = {
      idTeam: item.idTeam,
      scheduleDate: item.scheduleDate,
      name1: item.name1,
      name2: item.name2,
      building: item.building,
      roomType: item.roomType,
      unit: item.unit,
      startTime: item.startTime,
      endTime: item.endTime,
      totalTime: item.totalTime,
      notes: item.notes,
    };

    //update only one team
    setTeam(updatedTeam);

    // update this team inside teams list
    setTeams((prev) =>
      prev
        .filter((item) => item !== undefined && item !== null)
        .map((item) =>
          item.idTeam === updatedTeam.idTeam ? updatedTeam : item,
        ),
    );
  };

  const deleteTeam = async (idTeam: number) => {
    const response = await fetch(
      `${import.meta.env.VITE_DELETE_TEAM}/${idTeam}`,
      {
        method: "DELETE",
      },
    );

    if (!response.ok) {
      throw new Error(
        `Error deleting team ${idTeam}: ${response.status} - ${response.statusText}`,
      );
    }

    setTeams((prev) => prev.filter((oldTeam) => oldTeam.idTeam !== idTeam));
  };

  return (
    <TeamContext.Provider
      value={{
        teams,
        team,
        setTeam,
        selectedDate,
        setSelectedDate,
        getAllTeams,
        getTeam,
        createTeam,
        editTeam,
        deleteTeam,
      }}
    >
      {children}
    </TeamContext.Provider>
  );
};

export const useTeam = () => {
  const context = useContext(TeamContext);

  if (context === undefined) {
    throw new Error("TeamContext is undefined");
  }

  return context;
};

export function formatDate(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

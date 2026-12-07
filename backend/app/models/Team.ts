import { query } from "../db/pool.js";
import type { Teams } from "./Types.js";

const COLUMNS = `
    schedule_date,
    name1,
    name2,
    building,
    room_type,
    unit,
    start_time,
    end_time,
    total_time,
    notes 
`;

const COLUMNS_RETURNED = `
    id_team AS "idTeam",
    schedule_date AS "scheduleDate",
    name1,
    name2,
    building,
    room_type AS "roomType",
    unit,
    start_time AS "startTime",
    end_time AS "endTime",
    total_time AS "totalTime",
    notes 
`;

export async function getAll(date: string): Promise<Teams[]> {
  const result = await query(
    `
        SELECT id_team, ${COLUMNS} FROM teams
        WHERE schedule_date = $1`,
    [date],
  );

  return result.rows;
}

export async function getOneTeam(
  teamID: number,
  date: string,
): Promise<Teams[]> {
  const result = await query(
    `
        SELECT id_team, ${COLUMNS} FROM teams
        WHERE schedule_date = $1
        AND id_team = $2`,
    [date, teamID],
  );

  return result.rows;
}

export async function addTeam(data: Partial<Teams>): Promise<Teams> {
  const result = await query(
    `
        INSERT INTO teams (${COLUMNS}) 
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
        RETURNING ${COLUMNS_RETURNED}`,
    [
      data.scheduleDate,
      data.name1,
      data.name2,
      data.building,
      data.roomType,
      data.unit,
      data.startTime,
      data.endTime,
      data.totalTime,
      data.notes,
    ],
  );

  return result.rows[0];
}

export async function editTeam(
  teamId: number,
  data: Partial<Teams>,
): Promise<Teams> {
  const result = await query(
    `
        UPDATE teams 
        SET
            schedule_date = COALESCE($1, schedule_date),
            name1 = COALESCE($2, name1),
            name2 = COALESCE($3, name2),
            building = COALESCE($4, building),
            room_type = COALESCE($5, room_type),
            unit = COALESCE($6, unit),
            start_time = COALESCE($7, start_time),
            end_time = COALESCE($8, end_time),
            total_time = COALESCE($9, total_time),
            notes = COALESCE($10, notes)
        WHERE id_team = $11    
        RETURNING ${COLUMNS_RETURNED}`,
    [
      data.scheduleDate,
      data.name1,
      data.name2,
      data.building,
      data.roomType,
      data.unit,
      data.startTime,
      data.endTime,
      data.totalTime,
      data.notes,
      teamId,
    ],
  );

  return result.rows[0];
}

export async function removeTeam(teamId: number): Promise<Teams> {
  const result = await query(
    `
    DELETE FROM teams
    WHERE id_team = $1
    RETURNING ${COLUMNS_RETURNED};`,
    [teamId],
  );

  return result.rows[0];
}

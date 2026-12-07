import * as Teams from "../models/Team.js";
export async function getAllTeams(req, res) {
    try {
        const scheduleDate = req.query.scheduleDate;
        if (!scheduleDate) {
            return res.status(400).json({
                message: "scheduleDate is required!",
            });
        }
        const results = await Teams.getAll(scheduleDate);
        if (results.length === 0) {
            return res.status(404).json({ message: "Teams not found for this date" });
        }
        res.status(200).json({ message: `All teams for ${scheduleDate}`, results });
    }
    catch (error) {
        if (error instanceof Error) {
            res.status(500).json({ message: `${error.message}` });
        }
    }
}
export async function getTeam(req, res) {
    try {
        const { teamId } = req.params;
        if (!teamId) {
            return res.status(400).json({
                message: "teamId is required!",
            });
        }
        const scheduleDate = req.query.scheduleDate;
        if (!scheduleDate) {
            return res.status(400).json({
                message: "scheduleDate is required!",
            });
        }
        const results = await Teams.getOneTeam(Number(teamId), scheduleDate);
        if (results.length === 0) {
            return res.status(404).json({ message: "Team not found for this date" });
        }
        res.status(200).json({ message: "Requested team", results });
    }
    catch (error) {
        if (error instanceof Error) {
            res.status(500).json({ message: `${error.message}` });
        }
    }
}
export async function createTeam(req, res) {
    try {
        const { scheduleDate, name1, name2, building, roomType, unit, startTime, endTime, totalTime, notes, } = req.body;
        if (!scheduleDate || !name1 || !building || !roomType || !unit) {
            return res.status(400).json({
                message: "scheduleDate/ name1/ building/ roomType/ unit is required!",
            });
        }
        const results = await Teams.addTeam({
            scheduleDate,
            name1,
            name2,
            building,
            roomType,
            unit,
            startTime,
            endTime,
            totalTime,
            notes,
        });
        if (!results) {
            res.status(500).json({ message: "Error creating new team" });
            return;
        }
        res.status(201).json({ message: "Team created", results });
    }
    catch (error) {
        if (error instanceof Error) {
            res.status(500).json({ message: `${error.message}` });
        }
    }
}
export async function updateTeam(req, res) {
    try {
        const { teamId } = req.params;
        if (!teamId) {
            res.status(400).json({ message: "Team id is required!" });
            return;
        }
        const { scheduleDate, name1, name2, building, roomType, unit, startTime, endTime, totalTime, notes, } = req.body;
        if (!scheduleDate || !name1 || !building || !roomType || !unit) {
            return res.status(400).json({
                message: "scheduleDate/ name1/ building/ roomType/ unit is required!",
            });
        }
        const results = await Teams.editTeam(Number(teamId), {
            scheduleDate,
            name1,
            name2,
            building,
            roomType,
            unit,
            startTime,
            endTime,
            totalTime,
            notes,
        });
        if (!results) {
            res.status(500).json({ message: `Error updating team ${teamId}` });
            return;
        }
        res.status(200).json({ message: "Team updated", results });
    }
    catch (error) {
        if (error instanceof Error) {
            res.status(500).json({ message: `${error.message}` });
        }
    }
}
export async function deleteTeam(req, res) {
    try {
        const { teamId } = req.params;
        if (!teamId) {
            res.status(400).json({ message: "Team id is required!" });
            return;
        }
        const results = await Teams.removeTeam(Number(teamId));
        if (!results) {
            res.status(500).json({ message: `Error deleting team ${teamId}` });
            return;
        }
        res.status(200).json({ message: "Team deleted", results });
    }
    catch (error) {
        if (error instanceof Error) {
            res.status(500).json({ message: `${error.message}` });
        }
    }
}

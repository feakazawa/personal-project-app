import * as Guests from "../models/Guest.js";
export async function getAllGuests(req, res) {
    try {
        const checkinDate = req.query.checkinDate;
        if (!checkinDate) {
            return res.status(400).json({
                message: "checkinDate is required!",
            });
        }
        const results = await Guests.getAll(checkinDate);
        if (results.length === 0) {
            return res
                .status(404)
                .json({ message: "Guests not found for this date" });
        }
        res.status(200).json({ message: `All guests in ${checkinDate}`, results });
    }
    catch (error) {
        if (error instanceof Error) {
            res.status(500).json({ message: `${error.message}` });
        }
    }
}
export async function getGuest(req, res) {
    try {
        const { checkinId } = req.params;
        if (!checkinId) {
            return res.status(400).json({
                message: "checkinId is required!",
            });
        }
        const checkinDate = req.query.checkinDate;
        if (!checkinDate) {
            return res.status(400).json({
                message: "checkinDate is required!",
            });
        }
        const results = await Guests.getOneGuest(Number(checkinId), checkinDate);
        if (results.length === 0) {
            return res.status(404).json({ message: "Guest not found for this date" });
        }
        res.status(200).json({ message: "Requested guest", results });
    }
    catch (error) {
        if (error instanceof Error) {
            res.status(500).json({ message: `${error.message}` });
        }
    }
}
export async function createGuest(req, res) {
    try {
        const { sourceReservation, bookingNumber, checkinDate, checkinTime, guestName, fobReceived, buildingName, roomType, unit, isSDPaid, paymentMethod, paymentCard, cardLast4Digits, messageSent, buzzlySet, fobLocation, checkoutDate, checkoutTime, fobReturned, } = req.body;
        const results = await Guests.addGuest({
            sourceReservation,
            bookingNumber,
            checkinDate,
            checkinTime,
            guestName,
            fobReceived,
            buildingName,
            roomType,
            unit,
            isSDPaid,
            paymentMethod,
            paymentCard,
            cardLast4Digits,
            messageSent,
            buzzlySet,
            fobLocation,
            checkoutDate,
            checkoutTime,
            fobReturned,
        });
        if (!results) {
            res.status(500).json({ message: "Error creating new guest information" });
            return;
        }
        res.status(201).json({ message: "New guest created", results });
    }
    catch (error) {
        if (error instanceof Error) {
            res.status(500).json({ message: `${error.message}` });
        }
    }
}
export async function updateGuest(req, res) {
    try {
        const { checkinId } = req.params;
        if (!checkinId) {
            res.status(400).json({ message: "checkinId is required!" });
            return;
        }
        const { sourceReservation, bookingNumber, checkinDate, checkinTime, guestName, fobReceived, buildingName, roomType, unit, isSDPaid, paymentMethod, paymentCard, cardLast4Digits, messageSent, buzzlySet, fobLocation, checkoutDate, checkoutTime, fobReturned, } = req.body;
        const results = await Guests.editGuest(Number(checkinId), {
            sourceReservation,
            bookingNumber,
            checkinDate,
            checkinTime,
            guestName,
            fobReceived,
            buildingName,
            roomType,
            unit,
            isSDPaid,
            paymentMethod,
            paymentCard,
            cardLast4Digits,
            messageSent,
            buzzlySet,
            fobLocation,
            checkoutDate,
            checkoutTime,
            fobReturned,
        });
        if (!results) {
            res.status(500).json({ message: "Error updating guest info" });
            return;
        }
        res.status(200).json({ message: "Guest info updated", results });
    }
    catch (error) {
        if (error instanceof Error) {
            res.status(500).json({ message: `${error.message}` });
        }
    }
}
export async function deleteGuest(req, res) {
    try {
        const { checkinId } = req.params;
        if (!checkinId) {
            res.status(400).json({ message: "checkinId is required!" });
            return;
        }
        const results = await Guests.removeGuest(Number(checkinId));
        if (!results) {
            res.status(500).json({ message: "Error deleting guest info" });
            return;
        }
        res.status(200).json({ message: "Guest deleted", results });
    }
    catch (error) {
        if (error instanceof Error) {
            res.status(500).json({ message: `${error.message}` });
        }
    }
}

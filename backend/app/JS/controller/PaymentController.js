import * as Payments from "../models/Payment.js";
export async function getAllPayments(req, res) {
    try {
        const chargedDate = req.query.chargedDate;
        if (!chargedDate) {
            return res.status(400).json({
                message: "chargedDate is required!",
            });
        }
        const results = await Payments.getAll(chargedDate);
        if (results.length === 0) {
            return res
                .status(404)
                .json({ message: "Payments not found for this date" });
        }
        res
            .status(200)
            .json({ message: `All payments in ${chargedDate}`, results });
    }
    catch (error) {
        if (error instanceof Error) {
            res.status(500).json({ message: `${error.message}` });
        }
    }
}
export async function getPayment(req, res) {
    try {
        const { paymentId } = req.params;
        if (!paymentId) {
            return res.status(400).json({
                message: "paymentId is required!",
            });
        }
        const chargedDate = req.query.chargedDate;
        if (!chargedDate) {
            return res.status(400).json({
                message: "chargedDate is required!",
            });
        }
        const results = await Payments.getOnePayment(Number(paymentId), chargedDate);
        if (!results) {
            return res
                .status(404)
                .json({ message: "Payment not found for this date" });
        }
        res.status(200).json({ message: "Requested payment", results });
    }
    catch (error) {
        if (error instanceof Error) {
            res.status(500).json({ message: `${error.message}` });
        }
    }
}
export async function createPayment(req, res) {
    try {
        const { idCI, salesItem, salesType, quantity, price, total, paymentMethod, paymentCard, cardLast4Digits, chargedBy, chargedDate, } = req.body;
        const results = await Payments.addPayment(idCI, {
            salesItem,
            salesType,
            quantity,
            price,
            total,
            paymentMethod,
            paymentCard,
            cardLast4Digits,
            chargedBy,
            chargedDate,
        });
        if (!results) {
            res.status(500).json({ message: "Error creating new payment" });
            return;
        }
        res.status(201).json({ message: "New payment created", results });
    }
    catch (error) {
        if (error instanceof Error) {
            res.status(500).json({ message: `${error.message}` });
        }
    }
}
export async function updatePayment(req, res) {
    try {
        const { paymentId } = req.params;
        if (!paymentId) {
            res.status(400).json({ message: "paymentId is required!" });
            return;
        }
        const { idCI, salesItem, salesType, quantity, price, total, paymentMethod, paymentCard, cardLast4Digits, chargedBy, chargedDate, } = req.body;
        const results = await Payments.editPayment(Number(paymentId), {
            idCI,
            salesItem,
            salesType,
            quantity,
            price,
            total,
            paymentMethod,
            paymentCard,
            cardLast4Digits,
            chargedBy,
            chargedDate,
        });
        if (!results) {
            res.status(500).json({ message: "Error updating payment info" });
            return;
        }
        res.status(200).json({ message: "Payment info updated", results });
    }
    catch (error) {
        if (error instanceof Error) {
            res.status(500).json({ message: `${error.message}` });
        }
    }
}
export async function deletePayment(req, res) {
    try {
        const { paymentId } = req.params;
        if (!paymentId) {
            res.status(400).json({ message: "paymentId is required!" });
            return;
        }
        const results = await Payments.removePayment(Number(paymentId));
        if (!results) {
            res.status(500).json({ message: "Error deleting payment info" });
            return;
        }
        res.status(200).json({ message: "Payment deleted", results });
    }
    catch (error) {
        if (error instanceof Error) {
            res.status(500).json({ message: `${error.message}` });
        }
    }
}

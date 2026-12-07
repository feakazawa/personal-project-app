import { pool, query } from "../db/pool.js";
import type {
  Buildings,
  CheckIn,
  CheckOut,
  PaymentSD,
  SelfCheckIn,
} from "./Types.js";

const COLUMNS_CI = `
    source_reservation,
    booking_number,
    checkin_date,
    checkin_time,
    guest_name,
    fob_received
`;

const COLUMNS_CI_RETURNED = `
    id_CI AS "idCI",
    source_reservation AS "sourceReservation",
    booking_number AS "bookingNumber",
    checkin_date AS "checkinDate",
    checkin_time AS "checkinTime",
    guest_name AS "guestName",
    fob_received AS "fobReceived"
`;

const COLUMNS_BUILD_SELECT = `
    b.id_CI,
    b.building_name,
    b.room_type,
    b.unit,
    b.is_unit_clean
`;

const COLUMNS_BUILD_INSERT = `
    id_CI,
    building_name,
    room_type,
    unit,
    is_unit_clean
`;

const COLUMNS_BUILD_RETURNED = `
    building_name AS "buildingName",
    room_type AS "roomType",
    unit,
    is_unit_clean AS "isUnitClean"
`;

const COLUMNS_PAY_SD_SELECT = `
    pay.id_CI,
    pay.is_SD_paid,
    pay.payment_method,
    pay.payment_card,
    pay.card_last_4_digits
`;

const COLUMNS_PAY_SD_INSERT = `
    id_CI,
    is_SD_paid,
    payment_method,
    payment_card,
    card_last_4_digits
`;

const COLUMNS_PAY_SD_RETURNED = `
    is_SD_paid AS "isSDPaid",
    payment_method AS "paymentMethod",
    payment_card AS "paymentCard",
    card_last_4_digits AS "cardLast4Digits"
`;

const COLUMNS_SELF_CI_SELECT = `
    sci.id_CI,    
    sci.message_sent,
    sci.buzzly_set,
    sci.fob_location
`;

const COLUMNS_SELF_CI_INSERT = `
    id_CI,    
    message_sent,
    buzzly_set,
    fob_location
`;

const COLUMNS_SELF_CI_RETURNED = `
    message_sent AS "messageSent",
    buzzly_set AS "buzzlySet",
    fob_location AS "fobLocation"
`;

const COLUMNS_CO_SELECT = `
    co.id_CI,
    co.checkout_date,
    co.checkout_time,
    co.fob_returned
`;

const COLUMNS_CO_INSERT = `
    id_CI,
    checkout_date,
    checkout_time,
    fob_returned
`;

const COLUMNS_CO_RETURNED = `
    checkout_date AS "checkoutDate",
    checkout_time AS "checkoutTime",
    fob_returned AS "fobReturned"
`;

type GuestInfo = CheckIn & Buildings & PaymentSD & SelfCheckIn & CheckOut;

export async function getAll(date: string): Promise<GuestInfo[]> {
  const result = await query(
    `
        SELECT 
            ci.id_CI, 
            ${COLUMNS_CI},
            ${COLUMNS_BUILD_SELECT},
            ${COLUMNS_PAY_SD_SELECT},
            ${COLUMNS_SELF_CI_SELECT},
            ${COLUMNS_CO_SELECT} 
        FROM checkIn ci
        JOIN buildings b ON b.id_CI = ci.id_CI 
        JOIN paymentSD pay ON pay.id_CI = ci.id_CI
        JOIN selfCheckIn sci ON sci.id_CI = ci.id_CI
        JOIN checkOut co ON co.id_CI = ci.id_CI
        WHERE checkin_date = $1`,
    [date],
  );

  return result.rows;
}

export async function getOneGuest(
  checkinID: number,
  date: string,
): Promise<GuestInfo[]> {
  const result = await query(
    `
        SELECT 
            ci.id_CI, 
            ${COLUMNS_CI},
            ${COLUMNS_BUILD_SELECT},
            ${COLUMNS_PAY_SD_SELECT},
            ${COLUMNS_SELF_CI_SELECT},
            ${COLUMNS_CO_SELECT} 
        FROM checkIn ci
        JOIN buildings b ON b.id_CI = ci.id_CI 
        JOIN paymentSD pay ON pay.id_CI = ci.id_CI
        JOIN selfCheckIn sci ON sci.id_CI = ci.id_CI
        JOIN checkOut co ON co.id_CI = ci.id_CI
        WHERE checkin_date = $1
        AND ci.id_CI = $2`,
    [date, checkinID],
  );

  return result.rows;
}

export async function addGuest(data: Partial<GuestInfo>): Promise<GuestInfo> {
  const client = await pool.connect();

  try {
    //begin transaction
    await client.query("BEGIN");

    const checkinResult = await query(
      `
        INSERT INTO checkIn (${COLUMNS_CI})
        VALUES ($1, $2, $3, $4, $5, $6)
        RETURNING ${COLUMNS_CI_RETURNED}`,
      [
        data.sourceReservation,
        data.bookingNumber,
        data.checkinDate,
        data.checkinTime ?? null,
        data.guestName,
        data.fobReceived,
      ],
      client,
    );

    //use as foreign key in the other tables.
    const idCI = checkinResult.rows[0].idCI;

    const buildingResult = await query(
      `INSERT INTO buildings (${COLUMNS_BUILD_INSERT})
        VALUES($1, $2, $3, $4, $5)
        RETURNING ${COLUMNS_BUILD_RETURNED}`,
      [idCI, data.buildingName, data.roomType, data.unit, data.isUnitClean],
      client,
    );

    const paymentSDResult = await query(
      `
        INSERT INTO paymentSD (${COLUMNS_PAY_SD_INSERT})
        VALUES ($1, $2, $3, $4, $5)
        RETURNING ${COLUMNS_PAY_SD_RETURNED}`,
      [
        idCI,
        data.isSDPaid,
        data.paymentMethod,
        data.paymentCard,
        data.cardLast4Digits,
      ],
      client,
    );

    const selfCIResult = await query(
      `
        INSERT INTO selfCheckIn (${COLUMNS_SELF_CI_INSERT})
        VALUES ($1, $2, $3, $4)
        RETURNING ${COLUMNS_SELF_CI_RETURNED}`,
      [idCI, data.messageSent, data.buzzlySet, data.fobLocation],
      client,
    );

    const checkoutResult = await query(
      `
        INSERT INTO checkOut (${COLUMNS_CO_INSERT})
        VALUES ($1, $2, $3, $4)
        RETURNING ${COLUMNS_CO_RETURNED}`,
      [
        idCI,
        data.checkoutDate ?? null,
        data.checkoutTime ?? null,
        data.fobReturned ?? 0,
      ],
      client,
    );

    const guest = {
      ...checkinResult.rows[0],
      ...buildingResult.rows[0],
      ...paymentSDResult.rows[0],
      ...selfCIResult.rows[0],
      ...checkoutResult.rows[0],
    };

    // confirm if is everything ok
    await client.query("COMMIT");

    return guest;
  } catch (error) {
    await client.query("ROLLBACK");

    console.error("Error while inserting guest info:", error);
    throw error;
  } finally {
    client.release();
  }
}

export async function editGuest(
  checkinId: number,
  data: Partial<GuestInfo>,
): Promise<GuestInfo> {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const checkinResult = await query(
      `
        UPDATE checkIn
        SET
            source_reservation = COALESCE($1, source_reservation),
            booking_number = COALESCE($2, booking_number),
            checkin_date = COALESCE($3, checkin_date),
            checkin_time = COALESCE($4, checkin_time),
            guest_name = COALESCE($5, guest_name),
            fob_received = COALESCE($6, fob_received)
        WHERE id_CI = $7
        RETURNING ${COLUMNS_CI_RETURNED}`,
      [
        data.sourceReservation,
        data.bookingNumber,
        data.checkinDate,
        data.checkinTime ?? null,
        data.guestName,
        data.fobReceived,
        checkinId,
      ],
      client,
    );

    //use as foreign key in the other tables.
    const idCI = checkinResult.rows[0].idCI;

    const buildingResult = await query(
      `UPDATE buildings
      SET
            building_name = COALESCE($1, building_name),
            room_type = COALESCE($2, room_type),
            unit = COALESCE($3, unit),
            is_unit_clean = COALESCE($4, b.is_unit_clean)
        WHERE id_CI = $5    
        RETURNING ${COLUMNS_BUILD_RETURNED}`,
      [data.buildingName, data.roomType, data.unit, data.isUnitClean, idCI],
      client,
    );

    const paymentSDResult = await query(
      `
        UPDATE paymentSD
        SET
            is_SD_paid = COALESCE($1, is_SD_paid),
            payment_method = COALESCE($2, payment_method),
            payment_card = COALESCE($3, payment_card),
            card_last_4_digits = COALESCE($4, card_last_4_digits)
        WHERE id_CI = $5
        RETURNING ${COLUMNS_PAY_SD_RETURNED}`,
      [
        data.isSDPaid,
        data.paymentMethod,
        data.paymentCard,
        data.cardLast4Digits,
        idCI,
      ],
      client,
    );

    const selfCIResult = await query(
      `
        UPDATE selfCheckIn 
        SET
            message_sent = COALESCE($1, message_sent),
            buzzly_set = COALESCE($2, buzzly_set),
            fob_location = COALESCE($3, fob_location)
        WHERE id_CI = $4    
        RETURNING ${COLUMNS_SELF_CI_RETURNED}`,
      [data.messageSent, data.buzzlySet, data.fobLocation, idCI],
      client,
    );

    const checkoutResult = await query(
      `
        UPDATE checkOut
        SET
            checkout_date = COALESCE($1, checkout_date),
            checkout_time = COALESCE($2, checkout_time),
            fob_returned = COALESCE($3, fob_returned)
        WHERE id_CI = $4    
        RETURNING ${COLUMNS_CO_RETURNED}`,
      [
        data.checkoutDate ?? null,
        data.checkoutTime ?? null,
        data.fobReturned ?? 0,
        idCI,
      ],
      client,
    );

    const guest = {
      ...checkinResult.rows[0],
      ...buildingResult.rows[0],
      ...paymentSDResult.rows[0],
      ...selfCIResult.rows[0],
      ...checkoutResult.rows[0],
    };

    // confirm if is everything ok
    await client.query("COMMIT");

    return guest;
  } catch (error) {
    await client.query("ROLLBACK");

    console.error("Error while inserting guest info:", error);
    throw error;
  } finally {
    client.release();
  }
}

export async function removeGuest(checkinId: number): Promise<GuestInfo> {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const buildingResult = await query(
      `
        DELETE FROM buildings
        WHERE id_CI = $1
        RETURNING ${COLUMNS_BUILD_RETURNED};`,
      [checkinId],
      client,
    );

    const paymentSDResult = await query(
      `
        DELETE FROM paymentSD
        WHERE id_CI = $1
        RETURNING ${COLUMNS_PAY_SD_RETURNED}`,
      [checkinId],
      client,
    );

    const selfCIResult = await query(
      `
        DELETE FROM selfCheckIn
        WHERE id_CI = $1    
        RETURNING ${COLUMNS_SELF_CI_RETURNED}`,
      [checkinId],
      client,
    );

    const checkoutResult = await query(
      `
        DELETE FROM checkOut
        WHERE id_CI = $1    
        RETURNING ${COLUMNS_CO_RETURNED}`,
      [checkinId],
      client,
    );

    const checkinResult = await query(
      `
        DELETE FROM checkIn
        WHERE id_CI = $1
        RETURNING ${COLUMNS_CI_RETURNED};`,
      [checkinId],
      client,
    );

    if (checkinResult.rowCount === 0) {
      throw new Error("Guest not found");
    }

    const guest = {
      ...checkinResult.rows[0],
      ...buildingResult.rows[0],
      ...paymentSDResult.rows[0],
      ...selfCIResult.rows[0],
      ...checkoutResult.rows[0],
    };

    // confirm if is everything ok
    await client.query("COMMIT");

    return guest;
  } catch (error) {
    await client.query("ROLLBACK");

    console.error("Error while deleting guest info:", error);
    throw error;
  } finally {
    client.release();
  }
}

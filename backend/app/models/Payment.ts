import { query } from "../db/pool.js";
import type { CheckIn, Buildings, Payments } from "./Types.js";

const COLUMNS_CI_SELECT = `
    ci.id_CI,
    ci.source_reservation,
    ci.booking_number,
    ci.guest_name
`;

const COLUMNS_CI_INSERT = `
    id_CI,
    source_reservation,
    booking_number,
    guest_name
`;

const COLUMNS_CI_RETURNED = `
    id_CI AS "idCI",
    source_reservation AS "sourceReservation",
    booking_number AS "bookingNumber",
    guest_name AS "guestName"
`;

const COLUMNS_BUILD_SELECT = `
    b.unit
`;

const COLUMNS_BUILD_INSERT = `
    unit
`;

const COLUMNS_PAYMENT_SELECT = `
    p.sales_item,
    p.sales_type,
    p.quantity,
    p.price,
    p.total,
    p.payment_method,
    p.payment_card,
    p.card_last_4_digits,
    p.charged_by,
    p.charged_date
`;

const COLUMNS_PAYMENT_INSERT = `
    id_CI,
    sales_item,
    sales_type,
    quantity,
    price,
    total,
    payment_method,
    payment_card,
    card_last_4_digits,
    charged_by,
    charged_date
`;

const COLUMNS_PAYMENT_RETURNED = `
    id_payment AS "idPayment",
    id_CI AS "idCI",    
    sales_item AS "salesItem",
    sales_type AS "salesType",
    quantity,
    price,
    total,
    payment_method AS "paymentMethod",
    payment_card AS "paymentCard",
    card_last_4_digits AS "cardLast4Digits",
    charged_by AS "chargedBy",
    charged_date AS "chargedDate"  
`;

type GuestPayment = CheckIn & Buildings & Payments;

export async function getAll(date: string): Promise<GuestPayment[]> {
  const result = await query(
    `
        SELECT 
            p.id_payment,
            ${COLUMNS_CI_SELECT},
            ${COLUMNS_BUILD_SELECT},
            ${COLUMNS_PAYMENT_SELECT}
        FROM checkIn ci
        JOIN buildings b ON b.id_CI = ci.id_CI 
        JOIN payments p ON p.id_CI = ci.id_CI
        WHERE p.charged_date = $1
        ORDER BY p.id_payment`,
    [date],
  );

  return result.rows;
}

export async function getOnePayment(
  paymentID: number,
  date: string,
): Promise<GuestPayment> {
  const result = await query(
    `
       SELECT
            p.id_payment,
            ${COLUMNS_CI_SELECT},
            ${COLUMNS_BUILD_SELECT},
            ${COLUMNS_PAYMENT_SELECT}
        FROM checkIn ci
        JOIN buildings b ON b.id_CI = ci.id_CI
        JOIN payments p ON p.id_CI = ci.id_CI
        WHERE p.charged_date = $1
        AND p.id_payment = $2`,
    [date, paymentID],
  );

  return result.rows[0];
}

export async function addPayment(
  checkinId: number,
  data: Partial<Payments>,
): Promise<Payments> {
  const result = await query(
    `
        INSERT INTO payments (${COLUMNS_PAYMENT_INSERT})
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
        RETURNING ${COLUMNS_PAYMENT_RETURNED}`,
    [
      checkinId,
      data.salesItem,
      data.salesType,
      data.quantity,
      data.price,
      data.total,
      data.paymentMethod,
      data.paymentCard,
      data.cardLast4Digits,
      data.chargedBy,
      data.chargedDate,
    ],
  );

  return result.rows[0];
}

export async function editPayment(
  paymentId: number,
  data: Partial<Payments>,
): Promise<Payments> {
  const result = await query(
    `
        UPDATE payments 
        SET
            sales_item = COALESCE($1, sales_item),
            sales_type = COALESCE($2, sales_type),
            quantity = COALESCE($3, quantity),
            price = COALESCE($4, price),
            total = COALESCE($5, total),
            payment_method = COALESCE($6, payment_method),
            payment_card = COALESCE($7, payment_card),
            card_last_4_digits = COALESCE($8, card_last_4_digits),
            charged_by = COALESCE($9, charged_by),
            charged_date = COALESCE($10, charged_date)
            
        WHERE id_payment = $11
        RETURNING ${COLUMNS_PAYMENT_RETURNED}`,
    [
      data.salesItem,
      data.salesType,
      data.quantity,
      data.price,
      data.total,
      data.paymentMethod,
      data.paymentCard,
      data.cardLast4Digits,
      data.chargedBy,
      data.chargedDate,
      paymentId,
    ],
  );

  return result.rows[0];
}

export async function removePayment(paymentId: number): Promise<Payments> {
  const result = await query(
    `
        DELETE FROM payments
        WHERE id_payment = $1
        RETURNING ${COLUMNS_PAYMENT_RETURNED};`,
    [paymentId],
  );

  return result.rows[0];
}

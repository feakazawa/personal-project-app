export type Employees = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string;
};

export type Banking = {
  idBank: number;
  idEmployee: number;
  institutionNumber: number;
  transitNumber: number;
  accountNumber: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: string;
};

export type Addresses = {
  idAddress: number;
  idEmployee: number;
  employeeAddress: string;
  addressNumber: number;
  unit: number;
  city: string;
  province: string;
  postalCode: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string;
};

export type Buildings = {
  idBuilding: number;
  buildingName: string;
  roomType: string;
  unit: number;
  isUnitClean: boolean;
  createdAt: string;
  updatedAt: string;
};

export type Teams = {
  idTeam: number;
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
  createdAt: string;
  updatedAt: string;
};

export type Logs = {
  idLogs: number;
  changedBy: string;
  changedTime: string;
  changesDone: string;
};

export type CheckIn = {
  idCI: number;
  sourceReservation: string;
  bookingNumber: number;
  checkinDate: string;
  checkinTime: string;
  guestName: string;
  fobReceived: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: string;
};

export type SelfCheckIn = {
  idSCI: number;
  idCI: number;
  messageSent: boolean;
  buzzlySet: boolean;
  fobLocation: string;
  createdAt: string;
  updatedAt: string;
};

export type CheckOut = {
  idCO: number;
  idCI: number;
  checkoutDate: string;
  checkoutTime: string;
  fobReturned: number;
  createdAt: string;
  updatedAt: string;
};

export type PaymentSD = {
  idPaymentSD: number;
  idCI: number;
  isSDPaid: boolean;
  paymentMethod: string;
  paymentCard: string;
  cardLast4Digits: number;
  createdAt: string;
  updatedAt: string;
};

export type Payments = {
  idPayment: number;
  idCI: number;
  salesItem: string;
  salesType: string;
  quantity: number;
  price: number;
  total: number;
  paymentMethod: string;
  paymentCard: string;
  cardLast4Digits: number;
  chargedBy: string;
  chargedDate: string;
  createdAt: string;
  updatedAt: string;
};

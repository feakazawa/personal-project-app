DROP TABLE IF EXISTS employees CASCADE;
DROP TABLE IF EXISTS banking;
DROP TABLE IF EXISTS addresses;
DROP TABLE IF EXISTS checkIn CASCADE;
DROP TABLE IF EXISTS buildings;
DROP TABLE IF EXISTS selfCheckIn;
DROP TABLE IF EXISTS checkOut;
DROP TABLE IF EXISTS paymentSD;
DROP TABLE IF EXISTS payments;
DROP TABLE IF EXISTS teams;
DROP TABLE IF EXISTS logs;



CREATE TABLE employees (
    id SERIAL PRIMARY KEY,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(200) NOT NULL,
    email VARCHAR(100) NOT NULL,
    phone VARCHAR(50) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    deleted_at TIMESTAMP WITH TIME ZONE
);

CREATE TABLE banking (
    id_bank SERIAL PRIMARY KEY,
    id_employee INT REFERENCES employees (id),
    institution_number INT NOT NULL,
    transit_number INT NOT NULL,
    account_number INT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    deleted_at TIMESTAMP WITH TIME ZONE
);

CREATE TABLE addresses (
    id_address SERIAL PRIMARY KEY,
    id_employee INT REFERENCES employees (id),
    employee_address VARCHAR(200) NOT NULL,
    address_number INT NOT NULL,
    unit INT,
    city VARCHAR(100) NOT NULL,
    province VARCHAR(100) NOT NULL,
    postal_code VARCHAR(20) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    deleted_at TIMESTAMP WITH TIME ZONE
);

CREATE TABLE teams (
    id_team SERIAL PRIMARY KEY,
    schedule_date DATE NOT NULL,
    name1 VARCHAR(100) NOT NULL,
    name2 VARCHAR(100),
    building VARCHAR(20) NOT NULL,
    room_type VARCHAR(50) NOT NULL,
    unit VARCHAR(10) NOT NULL,
    start_time VARCHAR(5),
    end_time VARCHAR(5),
    total_time VARCHAR(5),
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE logs (
    id_logs SERIAL PRIMARY KEY,
    changed_by VARCHAR(50),
    changed_time TIMESTAMP,
    changes_done TEXT
);

CREATE TABLE checkIn (
    id_CI SERIAL PRIMARY KEY,
    source_reservation VARCHAR(50),
    booking_number INT,
    checkin_date DATE,
    checkin_time VARCHAR(50),
    guest_name VARCHAR(200),
    fob_received INT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    deleted_at TIMESTAMP WITH TIME ZONE
);

CREATE TABLE buildings (
    id_building SERIAL PRIMARY KEY,
    id_CI INT REFERENCES checkIn (id_CI),
    building_name VARCHAR(50) NOT NULL,
    room_type VARCHAR(50) NOT NULL,
    unit VARCHAR(10) NOT NULL,
    is_unit_clean BOOLEAN,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE selfCheckIn (
    id_SCI SERIAL PRIMARY KEY,
    id_CI INT REFERENCES checkIn (id_CI),
    message_sent BOOLEAN,
    buzzly_set BOOLEAN,
    fob_location VARCHAR(50),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE checkOut (
    id_CO SERIAL PRIMARY KEY,
    id_CI INT REFERENCES checkIn (id_CI),
    checkout_date DATE,
    checkout_time VARCHAR(50),
    fob_returned VARCHAR(50),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE paymentSD (
    id_payment_SD SERIAL PRIMARY KEY,
    id_CI INT REFERENCES checkIn (id_CI),
    is_SD_paid BOOLEAN,
    payment_method VARCHAR(30),
    payment_card VARCHAR(20),
    card_last_4_digits VARCHAR(4),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE Payments (
    id_payment SERIAL PRIMARY KEY,
    id_CI INT REFERENCES checkIn (id_CI),
    sales_item VARCHAR(30),
    sales_type VARCHAR(30),
    quantity INT,
    price DECIMAL(10, 2),
    total DECIMAL(10, 2),
    payment_method VARCHAR(30),
    payment_card VARCHAR(20),
    card_last_4_digits VARCHAR(4),
    charged_by VARCHAR(30),
    charged_date DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
)
TRUNCATE employees RESTART IDENTITY CASCADE;
TRUNCATE banking RESTART IDENTITY; 
TRUNCATE addresses RESTART IDENTITY; 
TRUNCATE checkIn RESTART IDENTITY CASCADE;
TRUNCATE buildings RESTART IDENTITY;
TRUNCATE selfCheckIn RESTART IDENTITY;
TRUNCATE checkOut RESTART IDENTITY;
TRUNCATE paymentSD RESTART IDENTITY;
TRUNCATE payments RESTART IDENTITY;
TRUNCATE teams RESTART IDENTITY;
TRUNCATE logs RESTART IDENTITY;



INSERT INTO employees (first_name, last_name, email, phone) VALUES
('Fernanda', 'Akazawa', 'fernanda@test.com', '(778) 345-9098'),
('Marta', 'Rodriguez', 'marta@test.com', '(778) 345-9091'),
('Luis', 'Santos', 'luis@test.com', '(778) 367-9098'),
('Laura', 'Smith', 'ls@test.com', '(778) 345-8098');

INSERT INTO banking (id_employee, institution_number, transit_number, account_number) VALUES 
(1, 002, 03145, 2341567),
(2, 002, 02245, 9065321),
(3, 001, 09832, 2451123),
(4, 003, 02134, 4563214);

INSERT INTO addresses (id_employee, employee_address, address_number, unit, city, province, postal_code) VALUES 
(2, 'Granville St', 978, 301,'Vancouver', 'BC', 'V7B-6X3'),
(3, 'West Pender St', 428, 701,'Vancouver', 'BC', 'V5B-3X3'),
(4, 'Richards St', 990, 0,'Vancouver', 'BC', 'V2X-2B3'),
(1, 'Hommer St', 1245, 402,'Vancouver', 'BC', 'V6B-5X5');

INSERT INTO teams (schedule_date, name1, name2, building, room_type, unit, start_time, end_time, total_time, notes) VALUES
('2026-11-30', 'Fernanda', 'Lorena', 'Pender', 'Studio', '704', '11:00', '11:35', '00:35', 'B2B'), 
('2026-11-30', 'Luis', '', 'Pender', 'Shared', '201-A', '11:00', '11:50', '00:50', ''),
('2026-11-30', 'Fernanda', 'Lorena', 'Pender', 'Studio', '705', '', '', '', ''), 
('2026-11-30', 'Fernanda', 'Lorena', 'Pender', 'Studio', '706', '', '', '', ''), 
('2026-11-30', 'Fernanda', 'Lorena', 'Pender', 'Studio', '803', '', '', '', 'B2B'), 
('2026-11-30', 'Fernanda', 'Lorena', 'Pender', 'Studio', '805', '', '', '', ''), 
('2026-11-30', 'Luis', '', 'Pender', 'Shared', '301-C', '', '', '', '');

INSERT INTO checkIn (source_reservation, booking_number, checkin_date, checkin_time, guest_name, fob_received) VALUES
('Booking', 23456778, '2026-09-01', '11:00 - 12:00', 'Ross Smith', 1),
('Booking', 12345678, '2026-08-10', '', 'Monique Alesia', 2),
('Walk-In', 54326789, '2026-11-30', 'After 18:00', 'John Reeves', 1);

INSERT INTO buildings (id_CI, building_name, room_type, unit, is_unit_clean) VALUES
(1, 'Richards', 'Shared', '201-A', false),
(2, 'Pender', 'Suite', '704', true),
(3, 'Pender', 'One Bedroom', '1003', false);

INSERT INTO selfCheckIn (id_CI, message_sent, buzzly_set, fob_location) VALUES
(1, true, true, 'inside unit'),
(3, false, false, ''),
(2, true, false, 'FD lockbox');

INSERT INTO checkOut (id_CI, checkout_date, checkout_time, fob_returned) VALUES
(2, '2026-08-12', '', 2),
(1, '2026-10-04', '10:00 - 11:00', 1),
(3, '2026-12-06', '', 1);

INSERT INTO paymentSD (id_CI, is_SD_paid, payment_method, payment_card, card_last_4_digits) VALUES
(1, true, 'cloudbeds', '', 0),
(2, true, 'clover machine', 'Visa', 0987),
(3, false, 'pending', '', 0);

INSERT INTO logs (changed_by, changed_time, changes_done) VALUES
('Fernanda', '2026-12-01 21:31:35.858915-07', 'rename name1 (Fernanda) to Yuki');

INSERT INTO payments (id_CI, sales_item, sales_type, quantity, price, total, payment_method, payment_card, card_last_4_digits, charged_by, charged_date) VALUES
(1, 'extension', 'Extension',1, 124.65, 124.65, 'clover', 'Visa', '1209', 'Lorena', '2026-12-01'),
(1, 'water', 'Sales', 2, 3.00, 6.00, 'clover', 'Visa', '1209', 'Lorena', '2026-12-01');
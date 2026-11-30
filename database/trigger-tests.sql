USE EventDB;
GO

--Deletes booking with chosen BookingID.
DELETE FROM Booking WHERE BookingID = 1;

SELECT * FROM Booking;
SELECT * FROM CancellationLog;
GO

--Deletes bookings with BookingID between chosen numbers.
DELETE FROM Booking WHERE BookingID BETWEEN 8 AND 10;

SELECT * FROM Booking;
SELECT * FROM CancellationLog;
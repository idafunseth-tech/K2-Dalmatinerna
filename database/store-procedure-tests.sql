USE EventDB;
GO

EXEC dbo.usp_CreateBooking @PersonID = 1, @ActivityID = 4, @BookingQuantity = 2;
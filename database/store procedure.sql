USE [EventDB]
GO
/****** Object:  StoredProcedure [dbo].[usp_CreateBooking]    Script Date: 2026-10-30 16:21:53 ******/
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO

CREATE PROCEDURE [dbo].[usp_CreateBooking]
    @PersonID INT,
    @ActivityID INT,
    @BookingQuantity INT = 1 -- Applies standard value if none is given
AS
BEGIN
    SET NOCOUNT ON;

    DECLARE @NewBookingID INT;

    -- Handle incorrect input
    IF NOT EXISTS (SELECT 1 FROM dbo.Person WHERE PersonID = @PersonID) 
       OR NOT EXISTS (SELECT 1 FROM dbo.Activity WHERE ActivityID = @ActivityID)
    BEGIN
        -- Return if empty
        SELECT 
            CAST(NULL AS INT) AS ActivityID,
            CAST(NULL AS NVARCHAR(150)) AS ActivityName,
            CAST(NULL AS INT) AS TotalQuantity
        WHERE 1 = 0; 
        RETURN;
    END

    -- Add new booking
    INSERT INTO dbo.Booking (PersonID, ActivityID, BookingQuantity, BookedAt)
    VALUES (@PersonID, @ActivityID, @BookingQuantity, SYSDATETIME());

    -- Save the ID of booking
    SET @NewBookingID = SCOPE_IDENTITY();

    -- Return booking info
    SELECT
        b.BookingID,
        p.PersonName,
        b.BookingQuantity,
        a.ActivityName,
        b.BookedAt
    FROM Booking AS b
    INNER JOIN Person AS p
        ON p.PersonID = b.PersonID
    INNER JOIN Activity AS a
        ON a.ActivityID = b.ActivityID
    WHERE b.BookingID = @NewBookingID;
END

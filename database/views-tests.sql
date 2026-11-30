USE EventDB;
GO

SELECT * FROM vw_BookedSlotsByActivity;

SELECT
	a.ActivityName,
	TotalQuantity;
FROM vw_BookedSlotsByActivity
ORDER BY TotalQuantity;
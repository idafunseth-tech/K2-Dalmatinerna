USE EventDB;
GO

SELECT * FROM vw_BookedSlotsByActivity;

SELECT
	ActivityName,
	TotalQuantity
FROM vw_BookedSlotsByActivity
ORDER BY TotalQuantity;
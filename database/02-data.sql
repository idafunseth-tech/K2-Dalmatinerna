USE EventDB;
GO


INSERT INTO Person (PersonName, PersonEmail, PersonPhoneNumber)
VALUES
	(N'Emma Johansson', N'emma.johansson@example.com', 0701234567),
	(N'Liam Andersson', N'liam.andersson@example.com', 0702345678),
	(N'Olivia Karlsson', N'olivia.karlsson@example.com', 0703456789),
	(N'Noah Nilsson', N'noah.nilsson@example.com', 0704567890),
	(N'Ava Eriksson', N'ava.eriksson@example.com', 0705678901),
	(N'Lucas Larsson', N'lucas.larsson@example.com', 0706789012),
	(N'Mia Olsson', N'mia.olsson@example.com', 0707890123),
	(N'Oliver Persson', N'oliver.persson@example.com', 0708901234),
	(N'Sofia Svensson', N'sofia.svensson@example.com', 0709012345),
	(N'William Gustafsson', N'william.gustafsson@example.com', 0700123456);


INSERT INTO Category (CategoryName)
VALUES
	(N'Motion'),
	(N'Kultur'),
	(N'Musik'),
	(N'Insamling'),
	(N'Workshop'),
	(N'Näringsliv'),
	(N'Mat'),
	(N'Konst');

INSERT INTO Organizer (OrganizerName, OrganizerEmail, OrganizerPhoneNumber)
VALUES
	(N'Sommarmusik Produktion AB', N'info@sommarmusikproduktion.se', 060123456),
	(N'Innovationsrådet', N'info@innovationsradet.se', 060111111),
	(N'Stiftelsen Hjälpande Hand', N'kansli@stiftelsenhjalpandehand.se', 060222222),
	(N'Innovationsrådet', N'info@innovationsradet.se', 060111111),
	(N'Ava Eriksson', N'ava.eriksson@exempel.se', 0755555555),
	(N'Matgillet', N'info@matgillet.se', 060333333);

INSERT INTO Location (LocationName, LocationAdress)
VALUES
	(N'Stadsparkens friluftscen', N'Gustav Adolfsvägen 10, 856 40 Sundsvall'),
	(N'Stadsbiblioteket', N'Packhusgatan 4, 852 31 Sundsvall'),
	(N'Grand Hotels festsal', N'Nybrogatan 13, 852 35 Sundsvall'),
	(N'Stadsbiblioteket', N'Packhusgatan 4, 852 31 Sundsvall'),
	(N'Stadsbiblioteket', N'Packhusgatan 4, 852 31 Sundsvall'),
	(N'Stora torget', N'Stora Torget 1–2, 852 30 Sundsvall');

INSERT INTO Activity (ActivityName, ActivityCapacity, ActivityDateTime, CategoryID)
VALUES
	(N'Sommarmusikfestival', 500, '2027-7-05T18:00:00', 3),
	(N'Toppmöte för teknisk innovation', 250, '2027-06-14T09:00:00', 6),
	(N'Vintergalan för välgörenhet', 150, '2026-12-19T19:30:00', 4),
	(N'Pitchkväll för startupbolag', 80, '2027-04-03T17:30:00', 6),
	(N'Årlig bokmässa', 300, '2027-01-16T10:00:00', 2),
	(N'Vårens matmarknad', 400, '2027-04-24T11:00:00', 7);

INSERT INTO Booking (BookedAt, BookingQuantity, PersonID, ActivityID)
VALUES
	('2026-11-02T09:15:00', 3, 7, 4),
	('2026-11-09T14:30:00', 5, 2, 9),
	('2026-11-16T11:00:00', 1, 10, 6),
	('2026-11-23T16:45:00', 4, 5, 1),
	('2026-12-01T08:00:00', 2, 8, 8),
	('2026-12-08T19:20:00', 5, 3, 10),
	('2026-12-15T13:10:00', 3, 6, 2),
	('2027-01-12T10:30:00', 1, 9, 5),
	('2027-01-19T17:00:00', 4, 1, 7),
	('2027-01-26T12:40:00', 2, 4, 3);

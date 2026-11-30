BEGIN TRY

BEGIN TRAN;

-- CreateSchema
IF NOT EXISTS (SELECT * FROM sys.schemas WHERE name = N'dbo') EXEC sp_executesql N'CREATE SCHEMA [dbo];';

-- CreateTable
CREATE TABLE [dbo].[Kanji] (
    [id] INT NOT NULL IDENTITY(1,1),
    -- Comparación binaria: la colación por defecto puede considerar iguales algunos kanji
    [character] NVARCHAR(1000) COLLATE Latin1_General_100_BIN2 NOT NULL,
    [jlpt] INT NOT NULL,
    [strokeCount] INT NOT NULL,
    [meanings] NVARCHAR(max) NOT NULL,
    [strokes] NVARCHAR(max) NOT NULL CONSTRAINT [Kanji_strokes_df] DEFAULT '[]',
    CONSTRAINT [Kanji_pkey] PRIMARY KEY CLUSTERED ([id]),
    CONSTRAINT [Kanji_character_key] UNIQUE NONCLUSTERED ([character])
);

-- CreateTable
CREATE TABLE [dbo].[Reading] (
    [id] INT NOT NULL IDENTITY(1,1),
    [kanjiId] INT NOT NULL,
    [type] NVARCHAR(1000) NOT NULL,
    [kana] NVARCHAR(1000) NOT NULL,
    [romaji] NVARCHAR(1000) NOT NULL,
    CONSTRAINT [Reading_pkey] PRIMARY KEY CLUSTERED ([id])
);

-- CreateTable
CREATE TABLE [dbo].[Example] (
    [id] INT NOT NULL IDENTITY(1,1),
    [kanjiId] INT NOT NULL,
    [word] NVARCHAR(1000) NOT NULL,
    [segments] NVARCHAR(max) NOT NULL,
    [romaji] NVARCHAR(1000) NOT NULL,
    [meaning] NVARCHAR(1000) NOT NULL,
    [readingType] NVARCHAR(1000) NOT NULL,
    CONSTRAINT [Example_pkey] PRIMARY KEY CLUSTERED ([id])
);

-- CreateTable
CREATE TABLE [dbo].[User] (
    [id] INT NOT NULL IDENTITY(1,1),
    [email] NVARCHAR(1000) NOT NULL,
    [name] NVARCHAR(1000) NOT NULL,
    [passwordHash] NVARCHAR(1000) NOT NULL,
    [createdAt] DATETIME2 NOT NULL CONSTRAINT [User_createdAt_df] DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT [User_pkey] PRIMARY KEY CLUSTERED ([id]),
    CONSTRAINT [User_email_key] UNIQUE NONCLUSTERED ([email])
);

-- CreateTable
CREATE TABLE [dbo].[Card] (
    [id] INT NOT NULL IDENTITY(1,1),
    [userId] INT NOT NULL,
    [kanjiId] INT NOT NULL,
    [kind] NVARCHAR(1000) NOT NULL,
    [due] DATETIME2 NOT NULL,
    [stability] FLOAT(53) NOT NULL CONSTRAINT [Card_stability_df] DEFAULT 0,
    [difficulty] FLOAT(53) NOT NULL CONSTRAINT [Card_difficulty_df] DEFAULT 0,
    [scheduledDays] INT NOT NULL CONSTRAINT [Card_scheduledDays_df] DEFAULT 0,
    [learningSteps] INT NOT NULL CONSTRAINT [Card_learningSteps_df] DEFAULT 0,
    [reps] INT NOT NULL CONSTRAINT [Card_reps_df] DEFAULT 0,
    [lapses] INT NOT NULL CONSTRAINT [Card_lapses_df] DEFAULT 0,
    [state] INT NOT NULL CONSTRAINT [Card_state_df] DEFAULT 0,
    [lastReview] DATETIME2,
    [introducedAt] DATETIME2 NOT NULL,
    CONSTRAINT [Card_pkey] PRIMARY KEY CLUSTERED ([id]),
    CONSTRAINT [Card_userId_kanjiId_kind_key] UNIQUE NONCLUSTERED ([userId],[kanjiId],[kind])
);

-- CreateTable
CREATE TABLE [dbo].[ReviewLog] (
    [id] INT NOT NULL IDENTITY(1,1),
    [cardId] INT NOT NULL,
    [rating] INT NOT NULL,
    [score] FLOAT(53),
    [reviewedAt] DATETIME2 NOT NULL,
    CONSTRAINT [ReviewLog_pkey] PRIMARY KEY CLUSTERED ([id])
);

-- CreateIndex
CREATE NONCLUSTERED INDEX [Reading_kanjiId_idx] ON [dbo].[Reading]([kanjiId]);

-- CreateIndex
CREATE NONCLUSTERED INDEX [Example_kanjiId_idx] ON [dbo].[Example]([kanjiId]);

-- CreateIndex
CREATE NONCLUSTERED INDEX [Card_userId_due_idx] ON [dbo].[Card]([userId], [due]);

-- CreateIndex
CREATE NONCLUSTERED INDEX [ReviewLog_cardId_idx] ON [dbo].[ReviewLog]([cardId]);

-- AddForeignKey
ALTER TABLE [dbo].[Reading] ADD CONSTRAINT [Reading_kanjiId_fkey] FOREIGN KEY ([kanjiId]) REFERENCES [dbo].[Kanji]([id]) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE [dbo].[Example] ADD CONSTRAINT [Example_kanjiId_fkey] FOREIGN KEY ([kanjiId]) REFERENCES [dbo].[Kanji]([id]) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE [dbo].[Card] ADD CONSTRAINT [Card_userId_fkey] FOREIGN KEY ([userId]) REFERENCES [dbo].[User]([id]) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE [dbo].[Card] ADD CONSTRAINT [Card_kanjiId_fkey] FOREIGN KEY ([kanjiId]) REFERENCES [dbo].[Kanji]([id]) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE [dbo].[ReviewLog] ADD CONSTRAINT [ReviewLog_cardId_fkey] FOREIGN KEY ([cardId]) REFERENCES [dbo].[Card]([id]) ON DELETE CASCADE ON UPDATE CASCADE;

COMMIT TRAN;

END TRY
BEGIN CATCH

IF @@TRANCOUNT > 0
BEGIN
    ROLLBACK TRAN;
END;
THROW

END CATCH


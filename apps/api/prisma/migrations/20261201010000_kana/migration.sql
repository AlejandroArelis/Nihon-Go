BEGIN TRY

BEGIN TRAN;

-- AlterTable
ALTER TABLE [dbo].[Kanji] ADD [script] NVARCHAR(10) NOT NULL CONSTRAINT [Kanji_script_df] DEFAULT 'kanji';

-- CreateIndex
CREATE NONCLUSTERED INDEX [Kanji_script_idx] ON [dbo].[Kanji]([script]);

COMMIT TRAN;

END TRY
BEGIN CATCH

IF @@TRANCOUNT > 0
BEGIN
    ROLLBACK TRAN;
END;
THROW

END CATCH


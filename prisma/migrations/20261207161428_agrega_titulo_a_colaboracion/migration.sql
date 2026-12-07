-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_PropuestaColaboracion" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "titulo" TEXT NOT NULL DEFAULT '',
    "nombre" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "descripcion" TEXT NOT NULL,
    "archivoUrl" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO "new_PropuestaColaboracion" ("archivoUrl", "createdAt", "descripcion", "email", "id", "nombre") SELECT "archivoUrl", "createdAt", "descripcion", "email", "id", "nombre" FROM "PropuestaColaboracion";
DROP TABLE "PropuestaColaboracion";
ALTER TABLE "new_PropuestaColaboracion" RENAME TO "PropuestaColaboracion";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

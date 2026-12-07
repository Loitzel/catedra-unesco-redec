-- CreateTable
CREATE TABLE "LoteCertificados" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "titulo" TEXT NOT NULL,
    "descripcion" TEXT,
    "plantillaUrl" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Certificado" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nombreTitular" TEXT NOT NULL,
    "organizacion" TEXT,
    "motivo" TEXT,
    "codigo" TEXT NOT NULL,
    "fechaEmision" TEXT,
    "categoria" TEXT,
    "datosExtra" TEXT,
    "loteId" INTEGER,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Certificado_loteId_fkey" FOREIGN KEY ("loteId") REFERENCES "LoteCertificados" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_Certificado" ("codigo", "createdAt", "fechaEmision", "id", "motivo", "nombreTitular", "organizacion") SELECT "codigo", "createdAt", "fechaEmision", "id", "motivo", "nombreTitular", "organizacion" FROM "Certificado";
DROP TABLE "Certificado";
ALTER TABLE "new_Certificado" RENAME TO "Certificado";
CREATE UNIQUE INDEX "Certificado_codigo_key" ON "Certificado"("codigo");
CREATE TABLE "new_Noticia" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "titulo" TEXT NOT NULL,
    "contenido" TEXT NOT NULL,
    "tipo" TEXT NOT NULL DEFAULT 'noticia',
    "autor" TEXT,
    "fecha" TEXT,
    "soloMiembros" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO "new_Noticia" ("autor", "contenido", "createdAt", "fecha", "id", "tipo", "titulo") SELECT "autor", "contenido", "createdAt", "fecha", "id", "tipo", "titulo" FROM "Noticia";
DROP TABLE "Noticia";
ALTER TABLE "new_Noticia" RENAME TO "Noticia";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

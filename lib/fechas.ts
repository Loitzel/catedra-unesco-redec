// Fechas del sitio se guardan como texto libre ("2026-12" o "2026-12-23",
// ver EventoForm.tsx) porque el equipo no siempre tiene el día exacto al
// publicar. Para el aviso de indicadores pendientes (pregunta 11, acordado
// 2026-12-02) basta con saber si la fecha ya se cumplió.
export function fechaYaPaso(fecha: string | null | undefined, ahora: Date): boolean {
  if (!fecha) return false;
  const match = fecha.match(/^(\d{4})-(\d{2})(?:-(\d{2}))?$/);
  if (!match) return false;
  const [, anio, mes, dia] = match;
  const limite = new Date(Number(anio), Number(mes) - 1, dia ? Number(dia) : 1);
  if (dia) {
    limite.setDate(limite.getDate() + 1); // vencido al día siguiente de la fecha exacta
  } else {
    limite.setMonth(limite.getMonth() + 1); // solo año-mes: vencido al cerrar ese mes
  }
  return limite <= ahora;
}

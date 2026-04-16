export function formatFecha(fecha: string | null | undefined): string {
  if (!fecha) {
    return '';
  }

  if (/^\d{4}-\d{2}-\d{2}$/.test(fecha)) {
    const [anio, mes, dia] = fecha.split('-');
    return `${dia}/${mes}/${anio}`;
  }

  return fecha;
}

export function normalize(value: string): string {
  return (value ?? '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

export function formatCurrency(value: number | undefined): string {
  if (!value) {
    value = 0;
  }

  return `S/ ${value.toLocaleString('en-US', {
    minimumFractionDigits: 2,
     maximumFractionDigits: 2,
  })}`;
}

export function parseDate(value: string): number {
  if (!value) {
    return 0;
  }

  if (value.includes('-')) {
    const [year, month, day] = value.split('-').map(Number);
    return new Date(year, month - 1, day).getTime();
  }

  if (value.includes('/')) {
    const [day, month, year] = value.split('/').map(Number);
    return new Date(year, month - 1, day).getTime();
  }

  return 0;
}


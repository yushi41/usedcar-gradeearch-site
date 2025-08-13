export function toCSV(items) {
  const headers = ['vin', 'make', 'carName', 'grade', 'year', 'date'];
  const lines = [headers.join(',')];
  for (const item of items) {
    lines.push(headers.map(h => item[h] || '').join(','));
  }
  return lines.join('\n');
}

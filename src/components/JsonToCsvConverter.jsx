export const jsonToCsv = (json) => {
  if (!Array.isArray(json)) {
    throw new Error('JSON must be an array');
  }
  if (json.length === 0) {
    return '';
  }
  const headers = Array.from(
    new Set(json.flatMap(item => Object.keys(item)))
  );
  const csvContent = [
    headers.join(','),
    ...json.map(item =>
      headers.map(header => {
        const value = item[header];
        if (value === null || value === undefined) {
          return '';
        }
        if (typeof value === 'string' && (value.includes(',') || value.includes('"') || value.includes('\n'))) {
          return `"${value.replace(/"/g, '""')}"`;
        }
        return value;
      }).join(',')
    )
  ].join('\n');
  return csvContent;
};

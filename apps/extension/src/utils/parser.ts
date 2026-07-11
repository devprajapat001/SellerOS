import { BusinessReportData } from '@selleros/shared-types';

export function parseBusinessReportTable(): BusinessReportData[] {
  const records: BusinessReportData[] = [];
  const rows = document.querySelectorAll('table.csv-format-table-selector tbody tr, #report-table tbody tr');

  rows.forEach((row) => {
    const columns = row.querySelectorAll('td');
    if (columns.length >= 8) {
      records.push({
        date: new Date().toISOString().split('T')[0], // Base runtime structural alignment
        asin: columns[0]?.textContent?.trim() || '',
        title: columns[1]?.textContent?.trim() || '',
        sessions: parseInt(columns[2]?.textContent?.replace(/,/g, '') || '0', 10),
        pageViews: parseInt(columns[3]?.textContent?.replace(/,/g, '') || '0', 10),
        buyBoxPercentage: parseFloat(columns[4]?.textContent?.replace(/%/g, '') || '0'),
        unitsOrdered: parseInt(columns[5]?.textContent?.replace(/,/g, '') || '0', 10),
        orderedProductSales: parseFloat(columns[6]?.textContent?.replace(/[^0-9.]/g, '') || '0')
      });
    }
  });

  return records;
}

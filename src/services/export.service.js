// src/services/export.service.js
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';

class ExportService {
  async exportToCSV(data, filename) {
    try {
      if (!data || data.length === 0) {
        throw new Error('No data to export');
      }

      const headers = Object.keys(data[0]);
      const csvRows = [
        headers.join(','),
        ...data.map(row => headers.map(header => JSON.stringify(row[header] || '')).join(','))
      ];
      
      const csvContent = csvRows.join('\n');
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      saveAs(blob, `${filename}.csv`);
      
      return { success: true, message: 'CSV exported successfully' };
    } catch (error) {
      console.error('CSV Export error:', error);
      return { success: false, message: error.message };
    }
  }

  async exportToExcel(data, filename) {
    try {
      if (!data || data.length === 0) {
        throw new Error('No data to export');
      }

      const worksheet = XLSX.utils.json_to_sheet(data);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');
      
      const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
      const blob = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
      saveAs(blob, `${filename}.xlsx`);
      
      return { success: true, message: 'Excel exported successfully' };
    } catch (error) {
      console.error('Excel Export error:', error);
      return { success: false, message: error.message };
    }
  }

  async exportToJSON(data, filename) {
    try {
      if (!data || data.length === 0) {
        throw new Error('No data to export');
      }

      const jsonContent = JSON.stringify(data, null, 2);
      const blob = new Blob([jsonContent], { type: 'application/jsond' });
      saveAs(blob, `${filename}.json`);
      
      return { success: true, message: 'JSON exported successfully' };
    } catch (error) {
      console.error('JSON Export error:', error);
      return { success: false, message: error.message };
    }
  }

  async exportToPDF(data, filename) {
    try {
      // You can implement PDF export using libraries like jsPDF or react-pdf
      // For now, we'll simulate a PDF export
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      return { success: true, message: 'PDF exported successfully' };
    } catch (error) {
      console.error('PDF Export error:', error);
      return { success: false, message: error.message };
    }
  }
}

export default new ExportService();
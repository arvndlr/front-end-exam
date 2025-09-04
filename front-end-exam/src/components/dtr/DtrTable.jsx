import React, { useState, useEffect } from 'react';
import '../../styles/DtrTable.css';

const DtrTable = ({ dtrRecords }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 10;
  const maxRecords = 100;

  // Use a fixed subset of records (e.g., first 100) to respect the limit
  const visibleRecords = dtrRecords.slice(0, maxRecords);
  
  // Pagination logic
  const totalRecords = visibleRecords.length;
  const totalPages = Math.ceil(totalRecords / recordsPerPage);
  const startIndex = (currentPage - 1) * recordsPerPage;
  const endIndex = startIndex + recordsPerPage;
  const currentRecords = visibleRecords.slice(startIndex, endIndex);

  // Reset to first page if records change and current page is out of bounds
  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(totalPages);
    }
  }, [dtrRecords, currentPage, totalPages]);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  return (
    <div className="dtr-table-container">
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Time In</th>
            <th>Time Out</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {currentRecords.length > 0 ? (
            currentRecords.map((record, index) => (
              <tr key={index}>
                <td>{record.date}</td>
                <td>{record.timeIn || '-'}</td>
                <td>{record.timeOut || '-'}</td>
                <td>{record.timeOut ? 'Complete' : 'In Progress'}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" className="no-records">No DTR records found.</td>
            </tr>
          )}
        </tbody>
      </table>

      {totalPages > 1 && (
        <div className="pagination">
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i + 1}
              onClick={() => handlePageChange(i + 1)}
              className={`pagination-btn ${currentPage === i + 1 ? 'active' : ''}`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default DtrTable;
// src/components/dtr/LeaveCreditsTable.jsx
import React from 'react';
import '../../styles/LeaveCreditsTable.css';

const leaveData = [
  { type: 'Vacation', credits: 7 },
  { type: 'Sick', credits: 5 },
  { type: 'Bereavement', credits: 3 },
  { type: 'Emergency Leave', credits: 2 },
  { type: 'Offset Leave', credits: 0 },
  { type: 'Compensatory Time Off', credits: 0 },
];

const LeaveCreditsTable = () => {
  return (
    <div className="leave-credits-table-container">
      <table>
        <thead>
          <tr>
            <th>Leaves</th>
            <th>Credits</th>
          </tr>
        </thead>
        <tbody>
          {leaveData.map((leave, index) => (
            <tr key={index}>
              <td>{leave.type}</td>
              <td>{leave.credits}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default LeaveCreditsTable;
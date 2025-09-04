// src/components/dtr/DtrTimeInOutModal.jsx

import React from 'react';
import Button from '../common/Button';
import '../../styles/DtrModal.css';

const DtrTimeInOutModal = ({ action, onConfirm, onCancel }) => {
  const isTimeIn = action === 'timeIn';

  // Conditionally set a CSS class based on the action
  const confirmButtonClass = isTimeIn ? 'dtr-modal-confirm' : 'dtr-modal-confirm dtr-modal-confirm-timeout';

  return (
    <div className="dtr-modal-content">
      <h3 className="dtr-modal-title">{isTimeIn ? 'Time In' : 'Time Out'}</h3>
      <p>Are you sure you want to time {isTimeIn ? 'in' : 'out'}?</p>
      <div className="dtr-modal-actions">
        <Button onClick={onConfirm} className={confirmButtonClass}>Yes</Button>
        <Button onClick={onCancel} className="dtr-modal-cancel">Cancel</Button>
      </div>
    </div>
  );
};

export default DtrTimeInOutModal;
import React from 'react';
import Button from '../common/Button';
import '../../styles/TaskListModal.css';

const TaskListModal = ({ onClose }) => {
  return (
    <div className="task-list-modal">
      <h3 className="task-list-title">Task List</h3>
      <ul className="task-list">
        <li>Complete frontend exam</li>
        <li>Review login page</li>
        <li>Test DTR table pagination</li>
        <li>Ensure responsiveness on mobile</li>
      </ul>
      <div className="task-list-actions">
        <Button onClick={onClose} className="btn-close">Close</Button>
      </div>
    </div>
  );
};

export default TaskListModal;
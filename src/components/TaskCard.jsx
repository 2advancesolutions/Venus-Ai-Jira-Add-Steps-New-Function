import React from 'react';
import '../styles/TaskCard.css';

const TaskCard = ({ task, onDragStart }) => {
  const handleDragStart = (e) => {
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', task.id);
    onDragStart(task);
  };

  return (
    <div
      className="task-card"
      draggable
      onDragStart={handleDragStart}
    >
      <div className="task-card-header">
        <span className="task-id">#{task.id}</span>
        <span className={`task-priority priority-${task.priority}`}>
          {task.priority}
        </span>
      </div>
      <h3 className="task-title">{task.title}</h3>
      {task.description && (
        <p className="task-description">{task.description}</p>
      )}
      {task.notes && (
        <div className="task-notes">
          <strong>Notes:</strong> {task.notes}
        </div>
      )}
    </div>
  );
};

export default TaskCard;

import React, { useState } from 'react';
import TaskCard from './TaskCard';
import '../styles/SwimLane.css';

const SwimLane = ({ lane, tasks, onDrop, onDragStart }) => {
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDragEnter = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const taskId = e.dataTransfer.getData('text/plain');
    onDrop(taskId, lane.id);
  };

  const laneTasks = tasks.filter(task => task.status === lane.id);

  return (
    <div className="swim-lane">
      <div className="swim-lane-header">
        <h2 className="swim-lane-title">{lane.title}</h2>
        <span className="task-count">{laneTasks.length}</span>
      </div>
      <div
        className={`swim-lane-content ${isDragOver ? 'drag-over' : ''}`}
        onDragOver={handleDragOver}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {laneTasks.length === 0 ? (
          <div className="empty-lane">Drop tasks here</div>
        ) : (
          laneTasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onDragStart={onDragStart}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default SwimLane;

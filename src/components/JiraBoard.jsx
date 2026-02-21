import React, { useState } from 'react';
import SwimLane from './SwimLane';
import AddTaskForm from './AddTaskForm';
import NotesModal from './NotesModal';
import Toast from './Toast';
import '../styles/JiraBoard.css';

const SWIM_LANES = [
  { id: 'not-read', title: 'Not Read' },
  { id: 'start', title: 'Start' },
  { id: 'done', title: 'Done' },
  { id: 'complete', title: 'Complete' }
];

const JiraBoard = () => {
  const [tasks, setTasks] = useState([]);
  const [nextId, setNextId] = useState(1);
  const [showAddForm, setShowAddForm] = useState(false);
  const [draggedTask, setDraggedTask] = useState(null);
  const [showNotesModal, setShowNotesModal] = useState(false);
  const [taskForNotes, setTaskForNotes] = useState(null);
  const [toasts, setToasts] = useState([]);

  const addToast = (message, type = 'info') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  };

  const handleAddTask = (taskData) => {
    const newTask = {
      id: nextId,
      ...taskData,
      status: 'not-read',
      notes: ''
    };
    setTasks(prev => [...prev, newTask]);
    setNextId(prev => prev + 1);
    addToast('Task added successfully!', 'success');
  };

  const handleDragStart = (task) => {
    setDraggedTask(task);
  };

  const handleDrop = (taskId, newStatus) => {
    const task = tasks.find(t => t.id === parseInt(taskId));
    if (!task || task.status === newStatus) {
      return;
    }

    const oldStatus = task.status;
    const oldLaneName = SWIM_LANES.find(l => l.id === oldStatus)?.title || oldStatus;
    const newLaneName = SWIM_LANES.find(l => l.id === newStatus)?.title || newStatus;

    // If moving to 'done', show notes modal
    if (newStatus === 'done') {
      setTaskForNotes({ ...task, newStatus });
      setShowNotesModal(true);
    } else {
      // Update task status immediately for other lanes
      setTasks(prev =>
        prev.map(t =>
          t.id === parseInt(taskId)
            ? { ...t, status: newStatus }
            : t
        )
      );
      addToast(`Task moved from "${oldLaneName}" to "${newLaneName}"`, 'success');
    }
    
    setDraggedTask(null);
  };

  const handleSaveNotes = (notes) => {
    if (taskForNotes) {
      setTasks(prev =>
        prev.map(t =>
          t.id === taskForNotes.id
            ? { ...t, status: taskForNotes.newStatus, notes }
            : t
        )
      );
      
      const oldLaneName = SWIM_LANES.find(l => l.id === taskForNotes.status)?.title || taskForNotes.status;
      const newLaneName = SWIM_LANES.find(l => l.id === taskForNotes.newStatus)?.title || taskForNotes.newStatus;
      
      addToast(`Task moved from "${oldLaneName}" to "${newLaneName}" with notes`, 'success');
    }
    setShowNotesModal(false);
    setTaskForNotes(null);
  };

  const handleCloseNotesModal = () => {
    // Still move the task even if notes modal is closed
    if (taskForNotes) {
      setTasks(prev =>
        prev.map(t =>
          t.id === taskForNotes.id
            ? { ...t, status: taskForNotes.newStatus }
            : t
        )
      );
      
      const oldLaneName = SWIM_LANES.find(l => l.id === taskForNotes.status)?.title || taskForNotes.status;
      const newLaneName = SWIM_LANES.find(l => l.id === taskForNotes.newStatus)?.title || taskForNotes.newStatus;
      
      addToast(`Task moved from "${oldLaneName}" to "${newLaneName}"`, 'success');
    }
    setShowNotesModal(false);
    setTaskForNotes(null);
  };

  return (
    <div className="jira-board">
      <div className="board-header">
        <h1>Jira Board</h1>
        <button className="btn-add-task" onClick={() => setShowAddForm(true)}>
          + Add Task
        </button>
      </div>
      
      <div className="board-content">
        {SWIM_LANES.map(lane => (
          <SwimLane
            key={lane.id}
            lane={lane}
            tasks={tasks}
            onDrop={handleDrop}
            onDragStart={handleDragStart}
          />
        ))}
      </div>

      {showAddForm && (
        <AddTaskForm
          onAddTask={handleAddTask}
          onClose={() => setShowAddForm(false)}
        />
      )}

      {showNotesModal && taskForNotes && (
        <NotesModal
          task={taskForNotes}
          onSave={handleSaveNotes}
          onClose={handleCloseNotesModal}
        />
      )}

      <div className="toast-container">
        {toasts.map(toast => (
          <Toast
            key={toast.id}
            message={toast.message}
            type={toast.type}
            onClose={() => removeToast(toast.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default JiraBoard;

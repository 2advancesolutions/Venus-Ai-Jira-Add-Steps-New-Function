import React, { useState } from 'react';
import '../styles/NotesModal.css';

const NotesModal = ({ task, onSave, onClose }) => {
  const [notes, setNotes] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(notes.trim());
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="notes-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Task Completed</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        <div className="modal-body">
          <p className="task-info">
            <strong>Task:</strong> {task.title}
          </p>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="notes">Why is this task done?</label>
              <textarea
                id="notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Add notes about task completion..."
                rows="6"
                autoFocus
              />
            </div>
            <div className="form-actions">
              <button type="button" className="btn-cancel" onClick={onClose}>
                Skip
              </button>
              <button type="submit" className="btn-submit">
                Save Notes
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default NotesModal;

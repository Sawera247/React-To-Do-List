import React from 'react'
import './style.css'

const DetailTask = ({ detailedTask, setDetailedTask, onSave, onClose }) => {
  return (
    <div className="modal">
        
        <div className="task-name">
            <p>What is to be done?</p>
            <input
                className='task'
                type="text"
                placeholder="Task Title"
                value={detailedTask.title}
                onChange={(e) => setDetailedTask({ ...detailedTask, title: e.target.value })}
            />
        </div>

        <div className="date">
            <p>Due date</p>
            <input
                className='task'
                type="date"
                value={detailedTask.date}
                onChange={(e) => setDetailedTask({ ...detailedTask, date: e.target.value })}
            />
        </div>
        
        <div className="time">
            <p>Due Time</p>
            <input
                className='task'
                type="time"
                value={detailedTask.time}
                onChange={(e) => setDetailedTask({ ...detailedTask, time: e.target.value })}
            />
        </div>

        <div className="repeat">
            <p>Repeat?</p>
            <select
                className='task'
                value={detailedTask.repeat}
                onChange={(e) => setDetailedTask({ ...detailedTask, repeat: e.target.value })}
            >
                <option value="none">No Repeat</option>
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
                <option value="monthly">Monthly</option>
            </select>
        </div>

        <main>
            <button className='cancel' onClick={onClose}>Cancel</button>
            <button className='save' onClick={onSave}>Save</button>
        </main>
        </div>
  )
}

export default DetailTask

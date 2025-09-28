import React, { useState } from 'react'
import DetailTask from './components/Detail-task/Detail-task'
import './App.css'

const App = () => {
  const [tasks, setTasks] = useState([])
  const [newTask, setNewTask] = useState('')
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [detailedTask, setDetailedTask] = useState({
    title: '',
    date: '',
    time: '',
    repeat: 'none'
  })

  const addTask = () => {
    if (newTask.trim() === '') return
    setTasks([...tasks, { text: newTask, done: false }])
    setNewTask('')
  }

  const addDetailedTask = () => {
    if (detailedTask.title.trim() === '') return
    setTasks([...tasks, { 
      text: detailedTask.title,
      date: detailedTask.date,
      time: detailedTask.time,
      repeat: detailedTask.repeat,
      done: false 
    }])
    setDetailedTask({ title: '', date: '', time: '', repeat: 'none' })
    setShowModal(false)
  }

  const toggleTask = (index) => {
    const updated = [...tasks]
    updated[index].done = !updated[index].done
    setTasks(updated)
  }

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index))
  }

  const filteredTasks = tasks.filter(task =>
    task.text.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className='main'>

      <nav>
        <div className='first'>
          <p className='logo'><i className="fa-solid fa-check"></i></p>
          <p className='name'>To Do List</p>
        </div>
        {!showModal && (
          <div className='second'>
            <input 
              type="text" 
              placeholder='Search' 
              className='search-input' 
              value={search} 
              onChange={(e) => setSearch(e.target.value)} 
            />
            <button className='search'><i className="fa-solid fa-magnifying-glass"></i></button>
          </div>
        )}
      </nav>

      <div className="container">
        {showModal ? (
          <DetailTask
            detailedTask={detailedTask}
            setDetailedTask={setDetailedTask}
            onSave={addDetailedTask}
            onClose={() => setShowModal(false)}
          />
        ) : 
        filteredTasks.length === 0 ? (
          <div className='default'>
            <p className='empty'><i className="fa-solid fa-hand-peace"></i></p>
            <p className='when-empty'>Nothing to do</p>
          </div>
        ) : (
          <ul className="task-list">
            {filteredTasks.map((task, index) => (
              <li key={index}>
                <input 
                  type="checkbox" 
                  checked={task.done} 
                  onChange={() => toggleTask(index)} 
                />
                <span style={{ textDecoration: task.done ? "line-through" : "none" }}>
                  {[task.text, task.date, task.time, task.repeat !== 'none' ? task.repeat : null]
                    .filter(Boolean)
                    .join(' | ')}
                </span>
                <button onClick={() => deleteTask(index)}>
                  <i class="fa-solid fa-trash"></i>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {!showModal && (
        <div className='bottom'>
          <div className="add-task">
            <button className='add' onClick={() => setShowModal(true)}><i className="fa-solid fa-plus"></i></button>
          </div>

          <div className="quick-input">
            <input 
              type="text" 
              placeholder='Enter Quick Task Here...' 
              className='input'  
              value={newTask} 
              onChange={(e) => setNewTask(e.target.value)} 
            />
            <button className='add-quick' onClick={addTask}>
              <i className="fa-solid fa-check"></i>
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default App

import { useState } from 'react'
import { Draggable } from '@hello-pangea/dnd'
import TaskModal from './TaskModal'

const priorityColors = {
  low: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
  high: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
}

const priorityLabels = {
  low: 'Low',
  medium: 'Medium',
  high: 'High'
}

export default function TaskCard({ task, index, onUpdate, onDelete, columnId }) {
  const [isEditing, setIsEditing] = useState(false)

  const handleSave = (updatedTask) => {
    onUpdate(task.id, updatedTask)
    setIsEditing(false)
  }

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this task?')) {
      onDelete(columnId, task.id)
    }
  }

  const formatDate = (dateString) => {
    if (!dateString) return null
    const date = new Date(dateString)
    const today = new Date()
    const tomorrow = new Date(today)
    tomorrow.setDate(tomorrow.getDate() + 1)
    
    if (date.toDateString() === today.toDateString()) {
      return 'Today'
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return 'Tomorrow'
    } else {
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    }
  }

  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && columnId !== 'column-3'

  return (
    <>
      <Draggable draggableId={task.id} index={index}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.draggableProps}
            {...provided.dragHandleProps}
            className={`task-card cursor-pointer group ${
              snapshot.isDragging ? 'shadow-xl ring-2 ring-primary-500' : ''
            }`}
            onClick={() => setIsEditing(true)}
          >
            <div className="flex items-start justify-between mb-2">
              <h4 className="font-medium text-gray-900 dark:text-gray-100 flex-1">
                {task.title}
              </h4>
              <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                priorityColors[task.priority]
              }`}>
                {priorityLabels[task.priority]}
              </div>
            </div>
            
            {task.description && (
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-3 line-clamp-2">
                {task.description}
              </p>
            )}
            
            <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
              {task.dueDate && (
                <span className={`flex items-center ${
                  isOverdue ? 'text-red-500 dark:text-red-400 font-medium' : ''
                }`}>
                  <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  {formatDate(task.dueDate)}
                  {isOverdue && ' - Overdue!'}
                </span>
              )}
              <span className="opacity-0 group-hover:opacity-100 transition-opacity">
                Click to edit
              </span>
            </div>
          </div>
        )}
      </Draggable>
      
      <TaskModal
        isOpen={isEditing}
        onClose={() => setIsEditing(false)}
        task={task}
        onSave={handleSave}
        onDelete={handleDelete}
      />
    </>
  )
}
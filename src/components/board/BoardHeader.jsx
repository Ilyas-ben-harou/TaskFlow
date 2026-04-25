import { useState } from 'react'
import { Link } from 'react-router-dom'
import Button from '../ui/Button'
import TaskModal from './TaskModal'

export default function BoardHeader({ board, onAddTask }) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  
  const handleAddTask = (task) => {
    // Add to first column (To Do)
    onAddTask(board.columns['column-1'].id, task)
    setIsModalOpen(false)
  }

  return (
    <>
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link 
              to="/"
              className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-colors"
            >
              <svg className="w-5 h-5 text-gray-600 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {board.title}
              </h1>
              {board.description && (
                <p className="text-gray-500 dark:text-gray-400 mt-1">
                  {board.description}
                </p>
              )}
            </div>
          </div>
          
          <Button onClick={() => setIsModalOpen(true)}>
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Task
          </Button>
        </div>
      </div>
      
      <TaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleAddTask}
      />
    </>
  )
}
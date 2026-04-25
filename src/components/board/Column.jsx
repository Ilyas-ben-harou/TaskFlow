import { Droppable } from '@hello-pangea/dnd'
import TaskCard from './TaskCard'

export default function Column({ column, tasks, onUpdateTask, onDeleteTask }) {
  return (
    <div className="flex-shrink-0 w-80">
      <div className="bg-gray-100 dark:bg-gray-800/50 rounded-lg p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <h3 className="font-semibold text-gray-700 dark:text-gray-300">
              {column.title}
            </h3>
            <span className="px-2 py-1 bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded-full text-xs font-medium">
              {tasks.length}
            </span>
          </div>
        </div>

        <Droppable droppableId={column.id}>
          {(provided, snapshot) => (
            <div
              ref={provided.innerRef}
              {...provided.droppableProps}
              className={`space-y-3 min-h-[200px] transition-colors duration-200 ${
                snapshot.isDraggingOver 
                  ? 'bg-primary-50 dark:bg-primary-900/20 rounded-lg ring-2 ring-primary-200 dark:ring-primary-700' 
                  : ''
              }`}
            >
              {tasks.length === 0 && (
                <div className="text-center py-8 text-gray-400 dark:text-gray-500 text-sm">
                  <svg className="mx-auto h-12 w-12 mb-2 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                  <p>Drop tasks here</p>
                </div>
              )}
              
              {tasks.map((task, index) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  index={index}
                  columnId={column.id}
                  onUpdate={(taskId, updates) => onUpdateTask(taskId, updates)}
                  onDelete={onDeleteTask}
                />
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </div>
    </div>
  )
}
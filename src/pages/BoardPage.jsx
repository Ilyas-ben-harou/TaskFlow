import { useParams, Navigate } from 'react-router-dom'
import { DragDropContext } from '@hello-pangea/dnd'
import { useBoards } from '../contexts/BoardContext'
import BoardHeader from '../components/board/BoardHeader'
import Column from '../components/board/Column'
import LoadingSpinner from '../components/ui/LoadingSpinner'

export default function BoardPage() {
  const { boardId } = useParams()
  const { getBoard, addTask, updateTask, deleteTask, moveTask } = useBoards()
  const board = getBoard(boardId)

  if (!board) {
    return (
      <div className="text-center py-12">
        <svg className="mx-auto h-16 w-16 text-gray-400 dark:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <h2 className="mt-4 text-lg font-medium text-gray-900 dark:text-gray-100">
          Board not found
        </h2>
        <p className="mt-2 text-gray-500 dark:text-gray-400">
          The board you're looking for doesn't exist or has been deleted.
        </p>
      </div>
    )
  }

  const handleAddTask = (columnId, task) => {
    addTask(board.id, columnId, task)
  }

  const handleUpdateTask = (taskId, updates) => {
    updateTask(board.id, taskId, updates)
  }

  const handleDeleteTask = (columnId, taskId) => {
    deleteTask(board.id, columnId, taskId)
  }

  const onDragEnd = (result) => {
    const { destination, source, draggableId } = result

    if (!destination) return

    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return
    }

    moveTask(
      board.id,
      source.droppableId,
      destination.droppableId,
      source.index,
      destination.index,
      draggableId
    )
  }

  return (
    <div className="animate-fade-in">
      <BoardHeader board={board} onAddTask={handleAddTask} />
      
      <DragDropContext onDragEnd={onDragEnd}>
        <div className="flex gap-6 overflow-x-auto pb-8">
          {board.columnOrder.map((columnId) => {
            const column = board.columns[columnId]
            const tasks = column.taskIds
              .map(taskId => board.tasks[taskId])
              .filter(Boolean)
            
            return (
              <Column
                key={column.id}
                column={column}
                tasks={tasks}
                onUpdateTask={handleUpdateTask}
                onDeleteTask={handleDeleteTask}
              />
            )
          })}
        </div>
      </DragDropContext>
    </div>
  )
}
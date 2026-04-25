import { createContext, useContext, useState, useEffect } from 'react'

const BoardContext = createContext()

export function useBoards() {
  const context = useContext(BoardContext)
  if (!context) {
    throw new Error('useBoards must be used within a BoardProvider')
  }
  return context
}

export function BoardProvider({ children }) {
  const [boards, setBoards] = useState(() => {
    const saved = localStorage.getItem('boards')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem('boards', JSON.stringify(boards))
  }, [boards])

  const createBoard = (title, description = '') => {
    const newBoard = {
      id: Date.now().toString(),
      title,
      description,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      columns: {
        'column-1': {
          id: 'column-1',
          title: 'To Do',
          taskIds: []
        },
        'column-2': {
          id: 'column-2',
          title: 'In Progress',
          taskIds: []
        },
        'column-3': {
          id: 'column-3',
          title: 'Done',
          taskIds: []
        }
      },
      tasks: {},
      columnOrder: ['column-1', 'column-2', 'column-3']
    }
    setBoards([...boards, newBoard])
    return newBoard
  }

  const deleteBoard = (boardId) => {
    setBoards(boards.filter(board => board.id !== boardId))
  }

  const getBoard = (boardId) => {
    return boards.find(board => board.id === boardId) || null
  }

  const updateBoard = (boardId, updates) => {
    setBoards(boards.map(board => 
      board.id === boardId 
        ? { ...board, ...updates, updatedAt: new Date().toISOString() }
        : board
    ))
  }

  const addTask = (boardId, columnId, task) => {
    setBoards(boards.map(board => {
      if (board.id !== boardId) return board
      
      const newTaskId = Date.now().toString()
      const newTask = {
        id: newTaskId,
        title: task.title,
        description: task.description || '',
        priority: task.priority || 'medium',
        dueDate: task.dueDate || null,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
      
      return {
        ...board,
        tasks: { ...board.tasks, [newTaskId]: newTask },
        columns: {
          ...board.columns,
          [columnId]: {
            ...board.columns[columnId],
            taskIds: [...board.columns[columnId].taskIds, newTaskId]
          }
        },
        updatedAt: new Date().toISOString()
      }
    }))
  }

  const updateTask = (boardId, taskId, updates) => {
    setBoards(boards.map(board => {
      if (board.id !== boardId) return board
      
      return {
        ...board,
        tasks: {
          ...board.tasks,
          [taskId]: {
            ...board.tasks[taskId],
            ...updates,
            updatedAt: new Date().toISOString()
          }
        },
        updatedAt: new Date().toISOString()
      }
    }))
  }

  const deleteTask = (boardId, columnId, taskId) => {
    setBoards(boards.map(board => {
      if (board.id !== boardId) return board
      
      const newTasks = { ...board.tasks }
      delete newTasks[taskId]
      
      return {
        ...board,
        tasks: newTasks,
        columns: {
          ...board.columns,
          [columnId]: {
            ...board.columns[columnId],
            taskIds: board.columns[columnId].taskIds.filter(id => id !== taskId)
          }
        },
        updatedAt: new Date().toISOString()
      }
    }))
  }

  const moveTask = (boardId, sourceColId, destColId, sourceIndex, destIndex, taskId) => {
    setBoards(boards.map(board => {
      if (board.id !== boardId) return board
      
      const newColumns = { ...board.columns }
      
      if (sourceColId === destColId) {
        const newTaskIds = Array.from(newColumns[sourceColId].taskIds)
        newTaskIds.splice(sourceIndex, 1)
        newTaskIds.splice(destIndex, 0, taskId)
        newColumns[sourceColId] = { ...newColumns[sourceColId], taskIds: newTaskIds }
      } else {
        const sourceTaskIds = Array.from(newColumns[sourceColId].taskIds)
        sourceTaskIds.splice(sourceIndex, 1)
        newColumns[sourceColId] = { ...newColumns[sourceColId], taskIds: sourceTaskIds }
        
        const destTaskIds = Array.from(newColumns[destColId].taskIds)
        destTaskIds.splice(destIndex, 0, taskId)
        newColumns[destColId] = { ...newColumns[destColId], taskIds: destTaskIds }
      }
      
      return {
        ...board,
        columns: newColumns,
        updatedAt: new Date().toISOString()
      }
    }))
  }

  return (
    <BoardContext.Provider value={{ 
      boards, 
      createBoard, 
      deleteBoard, 
      getBoard, 
      updateBoard,
      addTask,
      updateTask,
      deleteTask,
      moveTask
    }}>
      {children}
    </BoardContext.Provider>
  )
}
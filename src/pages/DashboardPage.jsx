import { useState } from 'react'
import { useBoards } from '../contexts/BoardContext'
import BoardCard from '../components/dashboard/BoardCard'
import CreateBoardModal from '../components/dashboard/CreateBoardModal'
import EmptyState from '../components/dashboard/EmptyState'
import Button from '../components/ui/Button'

export default function DashboardPage() {
  const { boards, createBoard, deleteBoard } = useBoards()
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <div className="animate-fade-in">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            My Boards
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Manage and organize your projects
          </p>
        </div>

        {boards.length > 0 && (
          <Button onClick={() => setIsModalOpen(true)}>
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            New Board
          </Button>
        )}
      </div>

      {boards.length === 0 ? (
        <EmptyState onCreateBoard={() => setIsModalOpen(true)} />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {boards.map((board) => (
            <BoardCard
              key={board.id}
              board={board}
              onDelete={deleteBoard}
            />
          ))}
        </div>
      )}

      <CreateBoardModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCreateBoard={createBoard}
      />
    </div>
  )
}
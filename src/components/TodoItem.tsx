import { useState } from 'react'
import { Todo } from '../types'
import '../styles/TodoItem.css'

interface TodoItemProps {
  todo: Todo
  onToggle: (id: string) => void
  onDelete: (id: string) => void
  onEdit: (id: string, title: string, description: string) => void
}

function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editTitle, setEditTitle] = useState(todo.title)
  const [editDescription, setEditDescription] = useState(todo.description)

  const handleEdit = () => {
    if (editTitle.trim()) {
      onEdit(todo.id, editTitle.trim(), editDescription.trim())
      setIsEditing(false)
    }
  }

  const handleCancel = () => {
    setEditTitle(todo.title)
    setEditDescription(todo.description)
    setIsEditing(false)
  }

  const formatDate = (timestamp: number): string => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  if (isEditing) {
    return (
      <div className="todo-item">
        <div className="todo-form-group">
          <input
            type="text"
            className="todo-form-input"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            placeholder="Enter todo title..."
          />
        </div>
        <div className="todo-form-group">
          <textarea
            className="todo-form-textarea"
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            placeholder="Enter todo description..."
          />
        </div>
        <div className="todo-item-actions">
          <button
            className="todo-item-button edit"
            onClick={handleEdit}
            disabled={!editTitle.trim()}
          >
            Save
          </button>
          <button className="todo-item-button delete" onClick={handleCancel}>
            Cancel
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <div className="todo-item-header">
        <input
          type="checkbox"
          className="todo-item-checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />
        <div className="todo-item-content">
          <h3 className="todo-item-title">{todo.title}</h3>
          {todo.description && (
            <p className="todo-item-description">{todo.description}</p>
          )}
          <div className="todo-item-meta">
            <span>Created: {formatDate(todo.createdAt)}</span>
            <span>Updated: {formatDate(todo.updatedAt)}</span>
          </div>
          <div className="todo-item-actions">
            <button
              className="todo-item-button edit"
              onClick={() => setIsEditing(true)}
            >
              Edit
            </button>
            <button
              className="todo-item-button delete"
              onClick={() => onDelete(todo.id)}
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TodoItem

import { useState, FormEvent } from 'react'
import '../styles/TodoForm.css'

interface TodoFormProps {
  onSubmit: (title: string, description: string) => void
}

function TodoForm({ onSubmit }: TodoFormProps) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (title.trim()) {
      onSubmit(title.trim(), description.trim())
      setTitle('')
      setDescription('')
    }
  }

  const handleCancel = () => {
    setTitle('')
    setDescription('')
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <h2 className="todo-form-title">Add New Todo</h2>

      <div className="todo-form-group">
        <label htmlFor="title" className="todo-form-label">
          Title
        </label>
        <input
          type="text"
          id="title"
          className="todo-form-input"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter todo title..."
          required
        />
      </div>

      <div className="todo-form-group">
        <label htmlFor="description" className="todo-form-label">
          Description
        </label>
        <textarea
          id="description"
          className="todo-form-textarea"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Enter todo description..."
        />
      </div>

      <div className="todo-form-actions">
        <button
          type="button"
          className="todo-form-button cancel"
          onClick={handleCancel}
        >
          Clear
        </button>
        <button
          type="submit"
          className="todo-form-button submit"
          disabled={!title.trim()}
        >
          Add Todo
        </button>
      </div>
    </form>
  )
}

export default TodoForm

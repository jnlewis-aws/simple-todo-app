import { Todo } from '../types'
import TodoItem from './TodoItem'
import '../styles/TodoList.css'

interface TodoListProps {
  todos: Todo[]
  onToggle: (id: string) => void
  onDelete: (id: string) => void
  onEdit: (id: string, title: string, description: string) => void
}

function TodoList({ todos, onToggle, onDelete, onEdit }: TodoListProps) {
  if (todos.length === 0) {
    return (
      <div className="todo-list">
        <p className="todo-list-empty">No todos found. Add one to get started!</p>
      </div>
    )
  }

  return (
    <div className="todo-list">
      <p className="todo-list-count">
        {todos.length} {todos.length === 1 ? 'todo' : 'todos'}
      </p>
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  )
}

export default TodoList

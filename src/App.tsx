import { useState } from 'react'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'
import { Todo, FilterType, SortType } from './types'
import './styles/App.css'

function App() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [filter, setFilter] = useState<FilterType>('all')
  const [sort, setSort] = useState<SortType>('createdAt')

  const addTodo = (title: string, description: string): void => {
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      title,
      description,
      completed: false,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    }
    setTodos([...todos, newTodo])
  }

  const toggleTodo = (id: string): void => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed, updatedAt: Date.now() }
          : todo
      )
    )
  }

  const deleteTodo = (id: string): void => {
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  const editTodo = (id: string, title: string, description: string): void => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, title, description, updatedAt: Date.now() }
          : todo
      )
    )
  }

  const getFilteredTodos = (): Todo[] => {
    let filtered = [...todos]

    if (filter === 'active') {
      filtered = filtered.filter((todo) => !todo.completed)
    } else if (filter === 'completed') {
      filtered = filtered.filter((todo) => todo.completed)
    }

    filtered.sort((a, b) => {
      if (sort === 'title') {
        return a.title.localeCompare(b.title)
      } else if (sort === 'updatedAt') {
        return b.updatedAt - a.updatedAt
      }
      return b.createdAt - a.createdAt
    })

    return filtered
  }

  const filteredTodos = getFilteredTodos()

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">Simple Todo App</h1>
        <p className="app-subtitle">Manage your tasks efficiently</p>
      </header>

      <main className="app-content">
        <TodoForm onSubmit={addTodo} />

        <div className="app-controls">
          <div>
            <button
              className={`filter-button ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All
            </button>
            <button
              className={`filter-button ${filter === 'active' ? 'active' : ''}`}
              onClick={() => setFilter('active')}
            >
              Active
            </button>
            <button
              className={`filter-button ${filter === 'completed' ? 'active' : ''}`}
              onClick={() => setFilter('completed')}
            >
              Completed
            </button>
          </div>

          <div>
            <button
              className={`sort-button ${sort === 'createdAt' ? 'active' : ''}`}
              onClick={() => setSort('createdAt')}
            >
              Created
            </button>
            <button
              className={`sort-button ${sort === 'updatedAt' ? 'active' : ''}`}
              onClick={() => setSort('updatedAt')}
            >
              Updated
            </button>
            <button
              className={`sort-button ${sort === 'title' ? 'active' : ''}`}
              onClick={() => setSort('title')}
            >
              Title
            </button>
          </div>
        </div>

        <TodoList
          todos={filteredTodos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onEdit={editTodo}
        />
      </main>
    </div>
  )
}

export default App

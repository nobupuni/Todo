import React, { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [todos, setTodos] = useState([])
  const [input, setInput] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('仕事')
  const [filterCategory, setFilterCategory] = useState('全て')
  const [newCategory, setNewCategory] = useState('')
  const [categories, setCategories] = useState(['仕事', '私生活', '買い物', '勉強'])
  const [isLoaded, setIsLoaded] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [categorySectionOpen, setCategorySectionOpen] = useState(false)

  // ローカルストレージからデータを読み込む（初期化）
  useEffect(() => {
    try {
      const savedTodos = localStorage.getItem('todos')
      const savedCategories = localStorage.getItem('categories')
      
      if (savedTodos) {
        setTodos(JSON.parse(savedTodos))
      }
      if (savedCategories) {
        setCategories(JSON.parse(savedCategories))
      }
    } catch (error) {
      console.error('ローカルストレージからの読み込みに失敗しました:', error)
    }
    setIsLoaded(true)
  }, [])

  // todos が変更されたときにローカルストレージに保存
  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem('todos', JSON.stringify(todos))
      } catch (error) {
        console.error('todos のローカルストレージ保存に失敗しました:', error)
      }
    }
  }, [todos, isLoaded])

  // categories が変更されたときにローカルストレージに保存
  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem('categories', JSON.stringify(categories))
      } catch (error) {
        console.error('categories のローカルストレージ保存に失敗しました:', error)
      }
    }
  }, [categories, isLoaded])

  const addTodo = () => {
    if (input.trim()) {
      setTodos([...todos, { id: Date.now(), text: input, completed: false, category: selectedCategory }])
      setInput('')
    }
  }

  const addCategory = () => {
    if (newCategory.trim() && !categories.includes(newCategory)) {
      setCategories([...categories, newCategory])
      setNewCategory('')
    }
  }

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTodo()
    }
  }

  const exportData = () => {
    const dataToExport = {
      todos,
      categories,
      exportedAt: new Date().toLocaleString('ja-JP')
    }
    const dataStr = JSON.stringify(dataToExport, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = `todo-backup-${Date.now()}.json`
    link.click()
  }

  const importData = (event) => {
    const file = event.target.files[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const imported = JSON.parse(e.target.result)
        if (imported.todos && imported.categories) {
          setTodos(imported.todos)
          setCategories(imported.categories)
          alert('データをインポートしました！')
        } else {
          alert('ファイル形式が無効です')
        }
      } catch (error) {
        alert('ファイルの読み込みに失敗しました')
      }
    }
    reader.readAsText(file)
    event.target.value = ''
  }

  const resetData = () => {
    if (window.confirm('全てのデータを削除してもよろしいですか？')) {
      setTodos([])
      setCategories(['仕事', '私生活', '買い物', '勉強'])
      localStorage.removeItem('todos')
      localStorage.removeItem('categories')
    }
  }

  const filteredTodos = filterCategory === '全て' 
    ? todos 
    : todos.filter(todo => todo.category === filterCategory)

  return (
    <div className="app">
      <div className="container">
        <div className="header">
          <h1>📝 Todo App</h1>
          <div className="menu-wrapper">
            <button 
              onClick={() => setMenuOpen(!menuOpen)}
              className="menu-button"
              aria-label="メニューを開く"
            >
              ⚙️
            </button>
            {menuOpen && (
              <div className="dropdown-menu">
                <button onClick={exportData} className="menu-item">
                  📥 バックアップ
                </button>
                <label className="menu-item menu-label">
                  📤 復元
                  <input
                    type="file"
                    accept=".json"
                    onChange={(e) => {
                      importData(e)
                      setMenuOpen(false)
                    }}
                    style={{ display: 'none' }}
                  />
                </label>
                <button 
                  onClick={() => {
                    resetData()
                    setMenuOpen(false)
                  }}
                  className="menu-item menu-item-danger"
                >
                  🗑️ リセット
                </button>
              </div>
            )}
          </div>
        </div>
        
        <div className="input-container">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="新しいタスクを入力..."
            className="todo-input"
          />
          <select 
            value={selectedCategory} 
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="category-select"
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          <button onClick={addTodo} className="add-button">
            追加
          </button>
        </div>

        <div className="category-section">
          <div className="category-header" onClick={() => setCategorySectionOpen(!categorySectionOpen)}>
            <h3>カテゴリ管理</h3>
            <span className={`toggle-icon ${categorySectionOpen ? 'open' : ''}`}>▼</span>
          </div>
          {categorySectionOpen && (
            <div className="category-content">
              <div className="add-category-container">
                <input
                  type="text"
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  placeholder="新しいカテゴリ..."
                  className="category-input"
                />
                <button onClick={addCategory} className="add-category-button">
                  追加
                </button>
              </div>
              <div className="category-filters">
                <button 
                  className={`filter-button ${filterCategory === '全て' ? 'active' : ''}`}
                  onClick={() => setFilterCategory('全て')}
                >
                  全て ({todos.length})
                </button>
                {categories.map(cat => (
                  <button
                    key={cat}
                    className={`filter-button ${filterCategory === cat ? 'active' : ''}`}
                    onClick={() => setFilterCategory(cat)}
                  >
                    {cat} ({todos.filter(t => t.category === cat).length})
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="stats">
          <span>全タスク: {todos.length}</span>
          <span>完了: {todos.filter(t => t.completed).length}</span>
          <span>未完了: {todos.filter(t => !t.completed).length}</span>
        </div>

        <ul className="todo-list">
          {filteredTodos.map(todo => (
            <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id)}
                className="checkbox"
              />
              <span className={`category-badge category-${todo.category}`}>
                {todo.category}
              </span>
              <span className="todo-text">{todo.text}</span>
              <button
                onClick={() => deleteTodo(todo.id)}
                className="delete-button"
              >
                削除
              </button>
            </li>
          ))}
        </ul>

        {todos.length === 0 && (
          <p className="empty-message">タスクはまだありません。新しいタスクを追加してください！</p>
        )}
        {todos.length > 0 && filteredTodos.length === 0 && (
          <p className="empty-message">このカテゴリにタスクはありません。</p>
        )}
      </div>
    </div>
  )
}

export default App

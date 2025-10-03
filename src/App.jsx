import { useState } from 'react'
import UsersList from './UsersList'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <h1>Users and Their Addresses</h1>
      <button onClick={() => setCount(count + 1)}>
        Re-render count: {count}
      </button>
      
      <UsersList counter={count} />
    </div>
  )
}

export default App

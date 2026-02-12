import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ExpenseTracker from './Components/ExpenseTacker'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className=''>
      <ExpenseTracker/>
      </div>
  )
}

export default App

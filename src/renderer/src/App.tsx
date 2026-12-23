import { useState } from 'react'
import LoginPage from './pages/LoginPage/LoginPage'
import HomePage from './pages/HomePage/HomePage'

function App(): React.JSX.Element {
  const [user, setUser] = useState('')

  return (
    <main>
      {!user ? <LoginPage onLogin={setUser} /> : <HomePage user={user} onLogout={setUser} />}
    </main>
  )
}

export default App

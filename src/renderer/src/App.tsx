import { useEffect, useState } from 'react'
import LoginPage from './pages/LoginPage/LoginPage'
import HomePage from './pages/HomePage/HomePage'

function App(): React.JSX.Element {
  const [user, setUser] = useState('')
  useEffect(() => {
    window.api.getCurrentUser().then((name) => {
      if (name) setUser(name)
    })
  }, [])

  async function handleLogout(): Promise<void> {
    await window.api.logout()
    setUser('')
  }

  return (
    <main>
      {!user ? <LoginPage onLogin={setUser} /> : <HomePage user={user} onLogout={handleLogout} />}
    </main>
  )
}

export default App

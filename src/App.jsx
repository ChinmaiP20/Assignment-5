import { useState } from 'react'
import Calculator from './components/Calculator'
import UserForm from './components/UserForm'
import ResumeBuilder from './components/ResumeBuilder'
import './styles/App.css'

const tabs = [
  { id: 'calculator', label: 'Problem 1 – Calculator' },
  { id: 'form',       label: 'Problem 2 – User Form' },
  { id: 'resume',     label: 'Problem 3 – Resume Builder' },
]

export default function App() {
  const [active, setActive] = useState('calculator')

  return (
    <div className="app">
      <header className="app-header">
        <h1>React UI Problems</h1>
        <nav className="tab-nav">
          {tabs.map(t => (
            <button
              key={t.id}
              className={`tab-btn ${active === t.id ? 'active' : ''}`}
              onClick={() => setActive(t.id)}
            >
              {t.label}
            </button>
          ))}
        </nav>
      </header>

      <main className="app-main">
        {active === 'calculator' && <Calculator />}
        {active === 'form'       && <UserForm />}
        {active === 'resume'     && <ResumeBuilder />}
      </main>
    </div>
  )
}

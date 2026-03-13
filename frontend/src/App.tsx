import Bowling from './Bowling'
import './index.css'

function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <div className="header-icon">🎳</div>
        <div>
          <h1>Bowling League Members</h1>
          <p className="subtitle">Here are the bowlers on the Marlins and the Sharks</p>
        </div>
      </div>
    </header>
  )
}

function App() {
  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <Bowling />
      </main>
    </div>
  )
}

export default App
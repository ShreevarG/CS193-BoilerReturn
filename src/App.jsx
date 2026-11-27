import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import './App.css'

function Home() {
  return (
    <div>
      <h1>Welcome to BoilerReturn</h1>
      <p>
        A lost-and-found platform for Purdue students.
        Report lost or found belongings and help return
        items to their owners.
      </p>

      <Link to="/items" className="button">Browse Items</Link>
      <Link to="/report" className="button">Report an Item</Link>
    </div>
  )
}

function BrowseItems() {
  return (
    <div>
      <h1>Browse Items</h1>
      <p>No items to display yet.</p>
    </div>
  )
}

function ReportItem() {
  return (
    <div>
      <h1>Report an Item</h1>
      <p>Reporting form coming soon.</p>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <nav>
        <h2>BoilerReturn</h2>

        <div>
          <Link to="/">Home</Link>
          <Link to="/items">Browse Items</Link>
          <Link to="/report">Report Item</Link>
        </div>
      </nav>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/items" element={<BrowseItems />} />
          <Route path="/report" element={<ReportItem />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default App
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import './App.css'
import ReportItem from './ReportItem.jsx'
import { useState } from 'react'
import BrowseItems from './BrowseItems.jsx'
import ItemDetails from './ItemDetails.jsx'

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

function App() {
  const [items, setItems] = useState([])

  function addItem(data) {
    const newItem = {
      ...data,
      id: crypto.randomUUID()
    }

    setItems(previous => [...previous, newItem])
  }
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
          <Route path="/items" element={<BrowseItems items={items} />} />
          <Route path="/report" element={<ReportItem addItem={addItem} />} />
          <Route path="/items/:id" element={<ItemDetails items={items} />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default App
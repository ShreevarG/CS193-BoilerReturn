import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import './App.css'
import ReportItem from './ReportItem.jsx'
import { useState, useEffect } from 'react'
import BrowseItems from './BrowseItems.jsx'
import ItemDetails from './ItemDetails.jsx'

function Home() {
  return (
    <div>
      <h1>Welcome to BoilerReturn!</h1>
      <p>
        BoilerReturn is a lost-and-found platform for Purdue students.
        Report lost or found belongings and help return
        items to their owners.
      </p>

      <Link to="/items" className="button">Browse Items</Link>
      <Link to="/report" className="button">Report an Item</Link>
    </div>
  )
}

function App() {
  //to load saved items during initialization so existing reports survive when user refreshes page
  const [items, setItems] = useState(() => {
    const savedItems = localStorage.getItem('items')
    return savedItems ? JSON.parse(savedItems) : []
  })
  //keep LocalStorage synchronized with state
  useEffect(() => {
    localStorage.setItem('items', JSON.stringify(items))
  }, [items])

  function addItem(data) {
    const newItem = {
      ...data,
      id: crypto.randomUUID(), //use unique IDs because multiple reports may have the same item name
      recovered: false
    }

    setItems(previous => [...previous, newItem])
  }

  function recoverItem(id) {
    //preserve the original report instead of permanently deleting recovered items
    setItems(previous =>
      previous.map(item =>
        item.id === id
          ? { ...item, recovered: true }
          : item
      )
    )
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
          <Route path="/items/:id" element={<ItemDetails items={items} recoverItem={recoverItem} />}
          />
        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default App
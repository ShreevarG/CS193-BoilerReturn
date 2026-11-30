import { Link } from 'react-router-dom'

function BrowseItems({ items }) {
  //filter out recovered items so users only see unresolved reports
  const activeItems = items.filter(item => !item.recovered)

  return (
    <div>
      <h1>Browse Items</h1>

      {activeItems.length === 0 && (
        <p>No active items to display.</p>
      )}

      {activeItems.map(item => (
        <div className="item-card" key={item.id}>
          <h2>{item.name}</h2>
          <p>Type: {item.type}</p>
          <p>Category: {item.category}</p>
          <p>Location: {item.location}</p>

          <Link to={`/items/${item.id}`} className="button">
            View Details
          </Link>
        </div>
      ))}
    </div>
  )
}

export default BrowseItems
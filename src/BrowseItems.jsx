import { Link } from 'react-router-dom'

function BrowseItems({ items }) {
  return (
    <div>
      <h1>Browse Items</h1>

      {items.length === 0 && (
        <p>No items to display.</p>
      )}

      {items.map(item => (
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
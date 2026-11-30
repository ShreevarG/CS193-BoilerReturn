import { useParams, Link } from 'react-router-dom'

function ItemDetails({ items, recoverItem }) {
  const { id } = useParams()
  const item = items.find(item => item.id === id)
  //handle invalid or outdated item URLs without crashing the application
  if (!item) {
    return <p>Item not found.</p>
  }

  function handleRecovery() {
    //require confirmation to prevent users from accidentally marking items as recovered
    if (window.confirm('Mark this item as recovered?')) {
      recoverItem(id)
    }
  }

  return (
    <div>
      <h1>{item.name}</h1>

      <p>Type: {item.type}</p>
      <p>Category: {item.category}</p>
      <p>Description: {item.description}</p>
      <p>Location: {item.location}</p>
      <p>Date: {item.date}</p>
      <p>
        Contact: <a href={`mailto:${item.email}`}>
          {item.email}
        </a>
      </p>

      <p>Status: {item.recovered ? 'Recovered' : 'Active'}</p>

      {!item.recovered && (
        <button className="button" onClick={handleRecovery}>
          Mark as Recovered
        </button>
      )}

      <Link to="/items" className="button">
        Back to Listings
      </Link>
    </div>
  )
}

export default ItemDetails
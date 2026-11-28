import { useParams, Link } from 'react-router-dom'

function ItemDetails({ items }) {
  const { id } = useParams()
  const item = items.find(item => item.id === id)

  if (!item) {
    return <p>Item not found.</p>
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

      <Link to="/items" className="button">
        Back to Listings
      </Link>
    </div>
  )
}

export default ItemDetails
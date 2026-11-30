import { useForm } from 'react-hook-form'
import { useState } from 'react'

function ReportItem({ addItem }) {
  const [submitted, setSubmitted] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm()

  function onSubmit(data) {
    addItem(data)
    setSubmitted(true)
    reset()
  }

  return (
    <div>
      <h1>Report an Item</h1>

      <form className="report-form"
        onSubmit={handleSubmit(onSubmit)}
        onChange={() => setSubmitted(false)}>

        <label>Report Type</label>
        <select {...register('type', {
          required: 'Select a report type'
        })}>
          <option value="">Select type</option>
          <option value="Lost">Lost Item</option>
          <option value="Found">Found Item</option>
        </select>
        <span className="error">{errors.type?.message}</span>

        <label>Item Name</label>
        <input
          placeholder="e.g. AirPods"
          {...register('name', {
            required: 'Item name is required',
            //trim whitespace to prevent blank spaces from passing validation
            validate: value =>
              value.trim().length >= 2 ||
              'Enter a valid item name'
          })}
        />
        <span className="error">{errors.name?.message}</span>

        <label>Category</label>
        <select {...register('category', {
          required: 'Select a category'
        })}>
          <option value="">Select category</option>
          <option>Electronics</option>
          <option>Clothing</option>
          <option>ID / Wallet</option>
          <option>Keys</option>
          <option>Books</option>
          <option>Bags</option>
          <option>Other</option>
        </select>
        <span className="error">{errors.category?.message}</span>

        <label>Description</label>
        <textarea
          placeholder="Describe the item"
          rows={4}
          {...register('description', {
            required: 'Description is required',
            //require a minimum description length to help users identify belongings
            validate: value =>
              value.trim().length >= 10 ||
              'Enter at least 10 characters'
          })}
        />
        <span className="error">{errors.description?.message}</span>

        <label>Location</label>
        <input
          placeholder="e.g. WALC"
          {...register('location', {
            required: 'Location is required',
            validate: value =>
              value.trim().length > 0 ||
              'Enter a valid location'
          })}
        />
        <span className="error">{errors.location?.message}</span>

        <label>Date Lost / Found</label>
        <input
          type="date"
          {...register('date', {
            required: 'Date is required',
            //reject future dates because reports describe events that have already occurred
            validate: value =>
              value <= new Date().toLocaleDateString('en-CA') ||
              'Date cannot be in the future'
          })}
        />
        <span className="error">{errors.date?.message}</span>

        <label>Contact Email</label>
        <input
          type="email"
          placeholder="Your email address"
          {...register('email', {
            required: 'Email is required',
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: 'Enter a valid email address'
            }
          })}
        />
        <span className="error">{errors.email?.message}</span>

        <button type="submit" className="button">
          Submit Report
        </button>

        {submitted && (
          <p className="success">
            Form submitted successfully!
          </p>
        )}
      </form>
    </div>
  )
}

export default ReportItem
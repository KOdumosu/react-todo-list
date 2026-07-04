import { useState } from "react"

export default function NewTodoForm({ onSubmit }) {
  const [newItems, setNewItems] = useState("")

  function handleSubmit(e) {
    e.preventDefault()

    if (newItems === "") return

    onSubmit(newItems)

    setNewItems("")
  }

  return (
    <form onSubmit={handleSubmit} className="new-item-form">
      <div className="form-row">
        <label htmlFor="item">New Item</label>

        <input
          value={newItems}
          onChange={(e) => setNewItems(e.target.value)}
          type="text"
          id="item"
        />
      </div>

      <button className="btn">Add</button>
    </form>
  )
}
import { useState } from "react";

function App() {
  // Initial items with unique IDs
  const [items, setItems] = useState([
    { id: 1, name: "Apple" },
    { id: 2, name: "Banana" },
    { id: 3, name: "Mango" },
    { id: 4, name: "Orange" }
  ]);

  // Input state for adding new item
  const [newItem, setNewItem] = useState("");

  // Remove item function
  const removeItem = (idToRemove) => {
    setItems(items.filter(item => item.id !== idToRemove));
  };

  // Add new item function
  const addItem = () => {
    if (newItem.trim() === "") return;
    const newId = items.length ? items[items.length - 1].id + 1 : 1;
    setItems([...items, { id: newId, name: newItem }]);
    setNewItem("");
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>My Item List</h2>

      {/* Input for adding new item */}
      <input 
        type="text" 
        value={newItem} 
        onChange={(e) => setNewItem(e.target.value)} 
        placeholder="Add new item"
      />
      <button onClick={addItem}>Add</button>

      {/* Render list with Remove buttons */}
      <ul>
        {items.map(item => (
          <li key={item.id} style={{ margin: "10px 0" }}>
            {item.name} 
            <button 
              onClick={() => removeItem(item.id)} 
              style={{ marginLeft: "10px" }}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;

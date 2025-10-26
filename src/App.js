import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ItemList from './components/ItemList';
import ItemForm from './components/ItemForm';
import './App.css';

function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentItem, setCurrentItem] = useState(null);

  // Fetch all items
  const fetchItems = async () => {
    setLoading(true);
    try {
      const res = await axios.get('/api/items');
      setItems(res.data);
    } catch (err) {
      console.error('Error fetching items:', err);
    } finally {
      setLoading(false);
    }
  };

  // Add new item
  const addItem = async (item) => {
    try {
      const res = await axios.post('/api/items', item);
      setItems([res.data, ...items]);
    } catch (err) {
      console.error('Error adding item:', err);
    }
  };

  // Update item
  const updateItem = async (id, updatedItem) => {
    try {
      const res = await axios.put(`/api/items/${id}`, updatedItem);
      setItems(items.map(item => item._id === id ? res.data : item));
      setCurrentItem(null);
    } catch (err) {
      console.error('Error updating item:', err);
    }
  };

  // Delete item
  const deleteItem = async (id) => {
    try {
      await axios.delete(`/api/items/${id}`);
      setItems(items.filter(item => item._id !== id));
    } catch (err) {
      console.error('Error deleting item:', err);
    }
  };

  // Set current item for editing
  const editItem = (item) => {
    setCurrentItem(item);
  };

  // Load items when component mounts
  useEffect(() => {
    fetchItems();
  }, []);

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">MERN CRUD Application</h1>
      <div className="row">
        <div className="col-md-6">
          <ItemForm 
            addItem={addItem} 
            currentItem={currentItem} 
            updateItem={updateItem} 
          />
        </div>
        <div className="col-md-6">
          {loading ? (
            <p className="text-center">Loading items...</p>
          ) : (
            <ItemList 
              items={items} 
              deleteItem={deleteItem} 
              editItem={editItem} 
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
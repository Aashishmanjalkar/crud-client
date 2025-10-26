import React, { useState, useEffect } from 'react';

const ItemForm = ({ addItem, currentItem, updateItem }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: ''
  });

  // Update form data when currentItem changes (for editing)
  useEffect(() => {
    if (currentItem) {
      setFormData({
        name: currentItem.name,
        description: currentItem.description || ''
      });
    } else {
      setFormData({ name: '', description: '' });
    }
  }, [currentItem]);

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    
    if (!formData.name.trim()) {
      alert('Please enter a name');
      return;
    }

    if (currentItem) {
      updateItem(currentItem._id, formData);
    } else {
      addItem(formData);
    }

    // Clear form
    setFormData({ name: '', description: '' });
  };

  return (
    <div className="form-container mb-4">
      <h3>{currentItem ? 'Edit Item' : 'Add New Item'}</h3>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="name" className="form-label">Name</label>
          <input
            type="text"
            className="form-control"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter item name"
          />
        </div>
        <div className="mb-3">
          <label htmlFor="description" className="form-label">Description</label>
          <textarea
            className="form-control"
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter item description"
            rows="3"
          ></textarea>
        </div>
        <button type="submit" className="btn btn-primary">
          {currentItem ? 'Update Item' : 'Add Item'}
        </button>
      </form>
    </div>
  );
};

export default ItemForm;
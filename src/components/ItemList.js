import React from 'react';

const ItemList = ({ items, deleteItem, editItem }) => {
  if (items.length === 0) {
    return <p className="text-center">No items found. Add some items!</p>;
  }

  return (
    <div className="item-list-container">
      <h3 className="mb-3">Items List</h3>
      {items.map(item => (
        <div key={item._id} className="card item-card mb-3">
          <div className="card-body">
            <h5 className="card-title">{item.name}</h5>
            <p className="card-text">{item.description}</p>
            <p className="card-text">
              <small className="text-muted">
                Created: {new Date(item.date).toLocaleDateString()}
              </small>
            </p>
            <div className="d-flex justify-content-end">
              <button 
                onClick={() => editItem(item)} 
                className="btn btn-sm btn-info btn-action"
              >
                Edit
              </button>
              <button 
                onClick={() => deleteItem(item._id)} 
                className="btn btn-sm btn-danger btn-action"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ItemList;
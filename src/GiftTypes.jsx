import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import Header from './Header';
import ConfirmModal from './ConfirmModal';
import { useApp } from './AppContext';
import { validateGiftType } from './validators';
export default function GiftTypes() {
  const { openSidebar } = useOutletContext();
  const { giftTypes, addGiftType, updateGiftType, deleteGiftType, orders } =
    useApp();

  const [newType, setNewType] = useState('');
  const [error, setError] = useState('');
  const [editingIndex, setEditingIndex] = useState(-1);
  const [editValue, setEditValue] = useState('');
  const [deleteIndex, setDeleteIndex] = useState(-1);

  const getOrderCount = (type) =>
    orders.filter((o) => o.giftType === type).length;

  const handleAdd = (e) => {
    e.preventDefault();
    const errors = validateGiftType(newType, giftTypes);
    if (errors.name) {
      setError(errors.name);
      return;
    }
    addGiftType(newType);
    setNewType('');
    setError('');
  };

  const startEdit = (index) => {
    setEditingIndex(index);
    setEditValue(giftTypes[index]);
  };

  const saveEdit = () => {
    const errors = validateGiftType(editValue, giftTypes, editingIndex);
    if (errors.name) return;
    updateGiftType(editingIndex, editValue);
    setEditingIndex(-1);
    setEditValue('');
  };

  const handleDelete = () => {
    if (deleteIndex >= 0) {
      deleteGiftType(deleteIndex);
      setDeleteIndex(-1);
    }
  };

  return (
    <>
      <Header
        title="Gift Types"
        subtitle="Manage your product categories"
        onMenuClick={openSidebar}
      />
      <div className="page-content">
        <div className="card gift-types__add">
          <h3 className="card__title">Add New Gift Type</h3>
          <form className="gift-types__form" onSubmit={handleAdd}>
            <input
              type="text"
              value={newType}
              onChange={(e) => {
                setNewType(e.target.value);
                setError('');
              }}
              placeholder="Enter gift type name..."
              className={error ? 'input--error' : ''}
            />
            <button type="submit" className="btn btn--primary">
              Add Type
            </button>
          </form>
          {error && <span className="form-error">{error}</span>}
        </div>

        <div className="card">
          <h3 className="card__title">All Gift Types ({giftTypes.length})</h3>
          <div className="gift-types__list">
            {giftTypes.map((type, index) => (
              <div key={type + index} className="gift-types__item">
                {editingIndex === index ? (
                  <div className="gift-types__edit-row">
                    <input
                      type="text"
                      value={editValue}
                      onChange={(e) => setEditValue(e.target.value)}
                      autoFocus
                    />
                    <button className="btn btn--sm btn--primary" onClick={saveEdit}>
                      Save
                    </button>
                    <button
                      className="btn btn--sm btn--secondary"
                      onClick={() => setEditingIndex(-1)}
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="gift-types__info">
                      <span className="gift-types__name">🎁 {type}</span>
                      <span className="gift-types__count">
                        {getOrderCount(type)} order{getOrderCount(type) !== 1 ? 's' : ''}
                      </span>
                    </div>
                    <div className="gift-types__actions">
                      <button
                        className="btn btn--sm btn--secondary"
                        onClick={() => startEdit(index)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn--sm btn--danger"
                        onClick={() => setDeleteIndex(index)}
                      >
                        Delete
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <ConfirmModal
        isOpen={deleteIndex >= 0}
        title="Delete Gift Type"
        message={`Are you sure you want to delete "${giftTypes[deleteIndex]}"? Existing orders with this type will keep their current label.`}
        confirmLabel="Delete"
        onConfirm={handleDelete}
        onCancel={() => setDeleteIndex(-1)}
        danger
      />
    </>
  );
}

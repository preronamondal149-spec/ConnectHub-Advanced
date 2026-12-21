import { useState } from 'react';
import type { Contact, ContactCategory } from '../types/Contact';
import '../styles/AddContactModal.css';

interface Props {
  onClose: () => void;
  onAdd: (contact: Contact) => void;
  editingContact?: Contact | null;
}

function AddContactModal({
  onClose,
  onAdd,
  editingContact
}: Props) {

  const [name, setName] = useState(editingContact?.name ?? '');
  const [email, setEmail] = useState(editingContact?.email ?? '');
  const [phone, setPhone] = useState(editingContact?.phone ?? '');

  const [organization, setOrganization] =
    useState(editingContact?.organization ?? '');

  const [designation, setDesignation] =
    useState(editingContact?.designation ?? '');

  const [category, setCategory] =
    useState<ContactCategory>(editingContact?.category ?? 'Mentor');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name.trim() || !email.trim()) return;

    const updatedContact: Contact = {
      id: editingContact?.id ?? Date.now(),
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      organization: organization.trim(),
      designation: designation.trim(),
      category,
      isFavorite: editingContact?.isFavorite ?? false,
      color: editingContact?.color ?? '#ede9fe'
    };

    onAdd(updatedContact);
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="contact-modal">

        <div className="modal-header">
          <h2>
            {editingContact ? 'Edit Contact' : 'Add New Contact'}
          </h2>

          <button
            type="button"
            className="close-btn"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="contact-form">

          <label>Full Name *</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter full name"
            required
          />

          <label>Email *</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter email"
            required
          />

          <label>Phone Number</label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Enter phone number"
          />

          <label>Organization</label>
          <input
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            placeholder="Enter organization"
          />

          <label>Designation</label>
          <input
            value={designation}
            onChange={(e) => setDesignation(e.target.value)}
            placeholder="Enter designation"
          />

          <label>Category</label>
          <select
            value={category}
            onChange={(e) =>
              setCategory(e.target.value as ContactCategory)
            }
          >
            <option value="Mentor">Mentor</option>
            <option value="Judge">Judge</option>
            <option value="Sponsor">Sponsor</option>
          </select>

          <div className="modal-actions">

            <button type="button" onClick={onClose}>
              Cancel
            </button>

            <button type="submit" className="save-contact">
              {editingContact ? 'Update Contact' : 'Save Contact'}
            </button>

          </div>

        </form>
      </div>
    </div>
  );
}

export default AddContactModal;
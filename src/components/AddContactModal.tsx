import { useState } from 'react';
import type { Contact, ContactCategory } from '../types/Contact';
import '../styles/AddContactModal.css';

interface Props {
  onClose: () => void;
  onAdd: (contact: Contact) => void;
}

function AddContactModal({ onClose, onAdd }: Props) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [organization, setOrganization] = useState('');
  const [designation, setDesignation] = useState('');
  const [category, setCategory] =
    useState<ContactCategory>('Mentor');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name.trim() || !email.trim()) return;

    const newContact: Contact = {
      id: Date.now(),
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      organization: organization.trim(),
      designation: designation.trim(),
      category,
      isFavorite: false,
      color: '#ede9fe'
    };

    onAdd(newContact);
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="contact-modal">
        <div className="modal-header">
          <h2>Add New Contact</h2>
          <button className="close-btn" onClick={onClose}>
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
              Save Contact
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddContactModal;
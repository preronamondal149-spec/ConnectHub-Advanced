import { useState, useEffect } from 'react';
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

  const [error, setError] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName || !trimmedEmail) {
      setError('Please enter both a full name and a valid email address.');
      return;
    }

    const updatedContact: Contact = {
      id: editingContact?.id ?? Date.now(),
      name: trimmedName,
      email: trimmedEmail,
      phone: phone.trim(),
      organization: organization.trim(),
      designation: designation.trim(),
      category,
      isFavorite: editingContact?.isFavorite ?? false,
      color: editingContact?.color ?? '#EDE9FE'
    };

    onAdd(updatedContact);
    onClose();
  };

  return (
    <div
      className="modal-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="contact-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-modal-title"
      >

        <div className="modal-header">
          <h2 id="contact-modal-title">
            {editingContact ? 'Edit Contact' : 'Add New Contact'}
          </h2>

          <button
            type="button"
            className="close-btn"
            aria-label="Close modal"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="contact-form">

          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}

          <label htmlFor="contact-name">Full Name *</label>
          <input
            id="contact-name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (error) setError('');
            }}
            placeholder="Enter full name"
            required
          />

          <label htmlFor="contact-email">Email *</label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (error) setError('');
            }}
            placeholder="Enter email"
            required
          />

          <label htmlFor="contact-phone">Phone Number</label>
          <input
            id="contact-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Enter phone number"
          />

          <label htmlFor="contact-organization">Organization</label>
          <input
            id="contact-organization"
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            placeholder="Enter organization"
          />

          <label htmlFor="contact-designation">Designation</label>
          <input
            id="contact-designation"
            value={designation}
            onChange={(e) => setDesignation(e.target.value)}
            placeholder="Enter designation"
          />

          <label htmlFor="contact-category">Category</label>
          <select
            id="contact-category"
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
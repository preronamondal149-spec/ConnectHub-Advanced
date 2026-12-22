import { Mail, Phone, Building2, Star, Pencil, Trash2 } from "lucide-react";
import type { Contact } from "../types/Contact";
import "../styles/ContactCard.css";

interface ContactCardProps {
  contact: Contact;
  onEdit: (contact: Contact) => void;
  onDelete: (id: number) => void;
  onFavorite: (id: number) => void;
}

function ContactCard({
  contact,
  onEdit,
  onDelete,
  onFavorite
}: ContactCardProps) {
  const initials = contact.name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map(word => word[0])
    .join("")
    .toUpperCase();

  return (
    <article className="contact-card">

      <div className="contact-card-header">

        <div
          className="contact-avatar"
          style={{ backgroundColor: contact.color }}
        >
          {initials}
        </div>

        <button
          type="button"
          className={`favorite-button ${
            contact.isFavorite ? 'is-favorite' : ''
          }`}
          aria-label={`Toggle favourite for ${contact.name}`}
          aria-pressed={contact.isFavorite}
          title={
            contact.isFavorite
              ? 'Remove from favourites'
              : 'Add to favourites'
          }
          onClick={() => onFavorite(contact.id)}
        >
          <Star
            size={20}
            aria-hidden="true"
            fill={contact.isFavorite ? 'currentColor' : 'none'}
          />
        </button>

      </div>

      <div className="contact-name">
        <h3>{contact.name}</h3>
        {contact.designation && <p>{contact.designation}</p>}
      </div>

      <span
        className={`category-badge ${contact.category.toLowerCase()}`}
      >
        {contact.category}
      </span>

      <div className="contact-details">

        {contact.organization && (
          <div className="contact-detail">
            <Building2 size={17} aria-hidden="true" />
            <span>{contact.organization}</span>
          </div>
        )}

        <div className="contact-detail">
          <Mail size={17} aria-hidden="true" />
          <a href={`mailto:${contact.email}`}>
            {contact.email}
          </a>
        </div>

        {contact.phone && (
          <div className="contact-detail">
            <Phone size={17} aria-hidden="true" />
            <a href={`tel:${contact.phone.replace(/\s+/g, '')}`}>
              {contact.phone}
            </a>
          </div>
        )}

      </div>

      <div className="contact-actions">

        <button
          type="button"
          className="edit-contact-btn"
          aria-label={`Edit ${contact.name}`}
          onClick={() => onEdit(contact)}
        >
          <Pencil size={16} aria-hidden="true" />
          Edit
        </button>

        <button
          type="button"
          className="delete-contact-btn"
          aria-label={`Delete ${contact.name}`}
          onClick={() => onDelete(contact.id)}
        >
          <Trash2 size={16} aria-hidden="true" />
          Delete
        </button>

      </div>

    </article>
  );
}

export default ContactCard;
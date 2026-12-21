import { Mail, Phone, Building2, Star, Pencil } from "lucide-react";
import type { Contact } from "../types/Contact";
import "../styles/ContactCard.css";

interface ContactCardProps {
  contact: Contact;
  onEdit: (contact: Contact) => void;
}

function ContactCard({ contact, onEdit }: ContactCardProps) {
  const initials = contact.name
    .split(" ")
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
          className="favorite-button"
          aria-label={`Favourite ${contact.name}`}
          title="Favourite"
          disabled
        >
          <Star size={20} />
        </button>

      </div>

      <div className="contact-name">
        <h3>{contact.name}</h3>
        <p>{contact.designation}</p>
      </div>

      <span
        className={`category-badge ${contact.category.toLowerCase()}`}
      >
        {contact.category}
      </span>

      <div className="contact-details">

        <div className="contact-detail">
          <Building2 size={17} />
          <span>{contact.organization}</span>
        </div>

        <div className="contact-detail">
          <Mail size={17} />
          <a href={`mailto:${contact.email}`}>
            {contact.email}
          </a>
        </div>

        <div className="contact-detail">
          <Phone size={17} />
          <a href={`tel:${contact.phone}`}>
            {contact.phone}
          </a>
        </div>

      </div>

      <button
        className="edit-contact-btn"
        onClick={() => onEdit(contact)}
      >
        <Pencil size={16} />
        Edit Contact
      </button>

    </article>
  );
}

export default ContactCard;
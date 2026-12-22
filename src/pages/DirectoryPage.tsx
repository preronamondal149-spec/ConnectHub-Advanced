import { useState, useEffect } from 'react';
import { Users, GraduationCap, Gavel, Handshake } from "lucide-react";
import Navbar from "../components/Navbar";
import type { NavView } from "../components/Navbar";
import StatCard from "../components/StatCard";
import ContactCard from "../components/ContactCard";
import SearchBar from "../components/SearchBar";
import { initialContacts } from "../data/contacts";
import "../styles/DirectoryPage.css";
import CategoryFilter from '../components/CategoryFilter';
import type { ContactCategory, Contact } from '../types/Contact';
import AddContactModal from '../components/AddContactModal';

const STORAGE_KEY = 'connecthub-contacts';
const VALID_CATEGORIES = new Set<ContactCategory>(['Mentor', 'Judge', 'Sponsor']);

function isValidContact(value: unknown): value is Contact {
  if (typeof value !== 'object' || value === null) return false;
  const item = value as Record<string, unknown>;
  return (
    typeof item.id === 'number' &&
    typeof item.name === 'string' &&
    typeof item.email === 'string' &&
    typeof item.phone === 'string' &&
    typeof item.organization === 'string' &&
    typeof item.designation === 'string' &&
    typeof item.category === 'string' &&
    VALID_CATEGORIES.has(item.category as ContactCategory) &&
    typeof item.isFavorite === 'boolean' &&
    typeof item.color === 'string'
  );
}

function loadSavedContacts(): Contact[] {
  try {
    const savedContacts = localStorage.getItem(STORAGE_KEY);
    if (!savedContacts) return initialContacts;

    const parsed: unknown = JSON.parse(savedContacts);
    if (!Array.isArray(parsed)) return initialContacts;

    return parsed.filter(isValidContact);
  } catch {
    return initialContacts;
  }
}

function DirectoryPage() {

  const [searchTerm, setSearchTerm] = useState("");

  const [showFavorites, setShowFavorites] = useState(false);
  const [contacts, setContacts] = useState<Contact[]>(loadSavedContacts);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(contacts)
      );
    } catch {
      // Ignore storage quota or access errors in restricted environments.
    }
  }, [contacts]);

  const [showModal, setShowModal] = useState(false);

  const [editingContact, setEditingContact] =
    useState<Contact | null>(null);

  const [selectedCategory, setSelectedCategory] =
    useState<'All' | ContactCategory>('All');

  const query = searchTerm.trim().toLowerCase();
  const activeView: NavView = showFavorites ? 'favourites' : 'dashboard';

  const handleNavigate = (view: NavView) => {
    if (view === 'favourites') {
      setShowFavorites(true);
      document.getElementById('directory-section')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    setShowFavorites(false);
    if (view === 'contacts') {
      document.getElementById('directory-section')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleAddContact = (newContact: Contact) => {
    setContacts((prev) => [...prev, newContact]);
  };

  const handleEditContact = (contact: Contact) => {
    setEditingContact(contact);
    setShowModal(true);
  };

  const handleDeleteContact = (id: number) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this contact?'
    );

    if (confirmDelete) {
      setContacts((prev) =>
        prev.filter((contact) => contact.id !== id)
      );
    }
  };

  const handleFavorite = (id: number) => {
    setContacts((prev) =>
      prev.map((contact) =>
        contact.id === id
          ? { ...contact, isFavorite: !contact.isFavorite }
          : contact
      )
    );
  };

  const handleUpdateContact = (updatedContact: Contact) => {
    setContacts((prev) =>
      prev.map((contact) =>
        contact.id === updatedContact.id
          ? updatedContact
          : contact
      )
    );
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingContact(null);
  };

  const filteredContacts = contacts.filter((contact) => {
    const matchesSearch =
      !query ||
      contact.name.toLowerCase().includes(query) ||
      contact.email.toLowerCase().includes(query) ||
      contact.organization.toLowerCase().includes(query) ||
      contact.designation.toLowerCase().includes(query) ||
      contact.category.toLowerCase().includes(query);

    const matchesCategory =
      selectedCategory === "All" ||
      contact.category === selectedCategory;

    const matchesFavorite =
      !showFavorites || contact.isFavorite;

    return matchesSearch && matchesCategory && matchesFavorite;
  });

  const mentors = contacts.filter(
    contact => contact.category === "Mentor"
  ).length;

  const judges = contacts.filter(
    contact => contact.category === "Judge"
  ).length;

  const sponsors = contacts.filter(
    contact => contact.category === "Sponsor"
  ).length;

  return (
    <div className="dashboard-layout">

      <Navbar activeView={activeView} onNavigate={handleNavigate} />

      <main className="dashboard-content">

        <header className="dashboard-header">
          <h1>Contact Dashboard</h1>
          <p>Manage and discover mentors, judges and sponsors.</p>
        </header>

        <section className="stats-grid">

          <StatCard
            title="Total Contacts"
            count={contacts.length}
            icon={Users}
            color="#DBEAFE"
          />

          <StatCard
            title="Mentors"
            count={mentors}
            icon={GraduationCap}
            color="#EDE9FE"
          />

          <StatCard
            title="Judges"
            count={judges}
            icon={Gavel}
            color="#FEF3C7"
          />

          <StatCard
            title="Sponsors"
            count={sponsors}
            icon={Handshake}
            color="#DCFCE7"
          />

        </section>

        <section id="directory-section" className="directory-section">

          <div className="directory-heading">
            <h2>Contact Directory</h2>
            <p>Search and browse your contacts.</p>
          </div>

          <button
            type="button"
            className="add-contact-btn"
            onClick={() => {
              setEditingContact(null);
              setShowModal(true);
            }}
          >
            + Add Contact
          </button>

          <SearchBar
            value={searchTerm}
            onChange={setSearchTerm}
          />

          <CategoryFilter
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />

          <button
            type="button"
            className={`favorites-filter ${
              showFavorites ? 'active' : ''
            }`}
            aria-pressed={showFavorites}
            onClick={() => setShowFavorites(!showFavorites)}
          >
            {showFavorites ? 'Show All Contacts' : '⭐ Favourites'}
          </button>

          <p className="results-count" aria-live="polite">
            Showing {filteredContacts.length} of {contacts.length} contacts
          </p>

          {filteredContacts.length === 0 ? (

            <div className="empty-state">
              <h3>No contacts found</h3>
              <p>Try a different name, email, or organization.</p>

              <button
                type="button"
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCategory('All');
                  setShowFavorites(false);
                }}
              >
                Clear search and filters
              </button>
            </div>

          ) : (

            <div className="contact-grid">
              {filteredContacts.map(contact => (
                <ContactCard
                  key={contact.id}
                  contact={contact}
                  onEdit={handleEditContact}
                  onDelete={handleDeleteContact}
                  onFavorite={handleFavorite}
                />
              ))}
            </div>

          )}

        </section>

      </main>

      {showModal && (
        <AddContactModal
          onClose={handleCloseModal}
          onAdd={
            editingContact
              ? handleUpdateContact
              : handleAddContact
          }
          editingContact={editingContact}
        />
      )}

    </div>
  );
}

export default DirectoryPage;
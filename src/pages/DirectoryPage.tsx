import { useState, useEffect } from 'react';
import { Users, GraduationCap, Gavel, Handshake } from "lucide-react";
import Navbar from "../components/Navbar";
import StatCard from "../components/StatCard";
import ContactCard from "../components/ContactCard";
import SearchBar from "../components/SearchBar";
import { initialContacts } from "../data/contacts";
import "../styles/DirectoryPage.css";
import CategoryFilter from '../components/CategoryFilter';
import type { ContactCategory, Contact } from '../types/Contact';
import AddContactModal from '../components/AddContactModal';

function DirectoryPage() {

  const [searchTerm, setSearchTerm] = useState("");

  const [contacts, setContacts] = useState<Contact[]>(() => {
    try {
      const savedContacts = localStorage.getItem('connecthub-contacts');

      return savedContacts
        ? JSON.parse(savedContacts)
        : initialContacts;
    } catch {
      return initialContacts;
    }
  });

  useEffect(() => {
    localStorage.setItem(
      'connecthub-contacts',
      JSON.stringify(contacts)
    );
  }, [contacts]);

  const [showModal, setShowModal] = useState(false);

  const [editingContact, setEditingContact] =
    useState<Contact | null>(null);

  const [selectedCategory, setSelectedCategory] =
    useState<'All' | ContactCategory>('All');

  const query = searchTerm.trim().toLowerCase();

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

    const matchesSearch = [
      contact.name,
      contact.email,
      contact.organization,
      contact.designation,
      contact.category
    ].some((field) =>
      field.toLowerCase().includes(query)
    );

    const matchesCategory =
      selectedCategory === 'All' ||
      contact.category === selectedCategory;

    return matchesSearch && matchesCategory;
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

      <Navbar />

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

        <section className="directory-section">

          <div className="directory-heading">
            <h2>Contact Directory</h2>
            <p>Search and browse your contacts.</p>
          </div>

          <button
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

import { useState, useEffect } from 'react';
import { Users, GraduationCap, Gavel, Handshake } from "lucide-react";
import Navbar from "../components/Navbar";
import StatCard from "../components/StatCard";
import ContactCard from "../components/ContactCard";
import SearchBar from "../components/SearchBar";
import { initialContacts } from "../data/contacts";
import "../styles/DirectoryPage.css";
import CategoryFilter from '../components/CategoryFilter';
import type { ContactCategory } from '../types/Contact';
import AddContactModal from '../components/AddContactModal';
import type { Contact } from '../types/Contact';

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

  const query = searchTerm.trim().toLowerCase();

  const [selectedCategory, setSelectedCategory] =
  useState<'All' | ContactCategory>('All');

  const handleAddContact = (newContact: Contact) => {
  setContacts((prev) => [...prev, newContact]);
};

  const filteredContacts = contacts.filter((contact) => {

  const matchesSearch = [
    contact.name,
    contact.email,
    contact.organization,
    contact.designation,
    contact.category
  ].some((field) =>
    field.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const matchesCategory =
    selectedCategory === 'All' ||
    contact.category === selectedCategory;

  return matchesSearch && matchesCategory;
});

  const mentors = initialContacts.filter(
    contact => contact.category === "Mentor"
  ).length;

  const judges = initialContacts.filter(
    contact => contact.category === "Judge"
  ).length;

  const sponsors = initialContacts.filter(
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
            count={initialContacts.length}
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
  onClick={() => setShowModal(true)}
>
  + Add Contact
</button>

          <SearchBar value={searchTerm} onChange={setSearchTerm} />

          <CategoryFilter
  selectedCategory={selectedCategory}
  onCategoryChange={setSelectedCategory}
/>

          <p className="results-count" aria-live="polite">
            Showing {filteredContacts.length} of {initialContacts.length} contacts
          </p>

          {filteredContacts.length === 0 ? (
            <div className="empty-state">
              <h3>No contacts found</h3>
              <p>Try a different name, email, or organization.</p>
              <button type="button" onClick={() => setSearchTerm("")}>
                Clear search
              </button>
            </div>
          ) : (
            <div className="contact-grid">
              {filteredContacts.map(contact => (
                <ContactCard key={contact.id} contact={contact} />
              ))}
            </div>
          )}
        </section>
      </main>
      {showModal && (
  <AddContactModal
    onClose={() => setShowModal(false)}
    onAdd={handleAddContact}
  />
)}
    </div>
  );
}

export default DirectoryPage;

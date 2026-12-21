
import { Users, GraduationCap, Gavel, Handshake } from "lucide-react";
import Navbar from "../components/Navbar";
import StatCard from "../components/StatCard";
import ContactCard from "../components/ContactCard";
import { initialContacts } from "../data/contacts";
import "../styles/DirectoryPage.css";

function DirectoryPage() {
  const totalContacts = initialContacts.length;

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
          <p>
            Manage and discover mentors, judges and sponsors.
          </p>
        </header>

        <section className="stats-grid">

          <StatCard
            title="Total Contacts"
            count={totalContacts}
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
            <p>Browse and manage your contacts.</p>
          </div>

          <div className="contact-grid">

            {initialContacts.map(contact => (
              <ContactCard
                key={contact.id}
                contact={contact}
              />
            ))}

          </div>

        </section>

      </main>

    </div>
  );
}

export default DirectoryPage;

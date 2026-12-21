
import { initialContacts } from "./data/contacts";

function App() {
  return (
    <div style={{ padding: "30px" }}>
      <h1>ConnectHub</h1>

      <p>Searchable Contact Directory</p>

      <h2 style={{ marginTop: "20px" }}>
        Total Contacts: {initialContacts.length}
      </h2>

      {initialContacts.map((contact) => (
        <div
          key={contact.id}
          style={{
            backgroundColor: contact.color,
            padding: "15px",
            marginTop: "10px",
            borderRadius: "10px"
          }}
        >
          <h3>{contact.name}</h3>
          <p>{contact.category}</p>
          <p>{contact.organization}</p>
        </div>
      ))}
    </div>
  );
}

export default App;

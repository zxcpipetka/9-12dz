import { useEffect, useState } from 'react';
import { nanoid } from 'nanoid';
import ContactForm from './components/ContactForm.jsx';
import Filter from './components/Filter.jsx';
import ContactList from './components/ContactList.jsx';

const STORAGE_KEY = 'phonebook_contacts';

function App() {
  const [contacts, setContacts] = useState(() => {
    try {
      const savedContacts = localStorage.getItem(STORAGE_KEY);
      return savedContacts ? JSON.parse(savedContacts) : [];
    } catch (error) {
      console.warn('Failed to read contacts from localStorage:', error);
      return [];
    }
  });
  const [filter, setFilter] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(contacts));
    } catch (error) {
      console.warn('Failed to save contacts to localStorage:', error);
    }
  }, [contacts]);

  const addContact = ({ name, number }) => {
    const normalized = name.trim().toLowerCase();
    if (contacts.some(contact => contact.name.toLowerCase() === normalized)) {
      alert(`${name} уже есть в телефонной книге`);
      return false;
    }

    setContacts(prevContacts => [
      ...prevContacts,
      { id: nanoid(), name: name.trim(), number: number.trim() },
    ]);
    return true;
  };

  const deleteContact = contactId => {
    setContacts(prevContacts => prevContacts.filter(contact => contact.id !== contactId));
  };

  const visibleContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="app-shell">
      <h1>Phonebook</h1>
      <ContactForm onAddContact={addContact} />

      <h2>Contacts</h2>
      <Filter value={filter} onChange={setFilter} />
      <ContactList contacts={visibleContacts} onDelete={deleteContact} />
    </div>
  );
}

export default App;

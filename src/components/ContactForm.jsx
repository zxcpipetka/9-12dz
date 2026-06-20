import { useState } from 'react';

const initialState = { name: '', number: '' };

function ContactForm({ onAddContact }) {
  const [formState, setFormState] = useState(initialState);

  const handleChange = event => {
    const { name, value } = event.target;
    setFormState(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = event => {
    event.preventDefault();
    if (!formState.name.trim() || !formState.number.trim()) {
      return;
    }

    const success = onAddContact(formState);
    if (success) {
      setFormState(initialState);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="contact-form">
      <label>
        Name
        <input
          type="text"
          name="name"
          value={formState.name}
          onChange={handleChange}
          pattern="^[a-zA-Zа-яА-Я]+(([' -][a-zA-Zа-яА-Я ])?[a-zA-Zа-яА-Я]*)*$"
          title="Name may contain only letters, apostrophe, dash and spaces. For example Adrian, Jacob Mercer, Charles de Batz de Castelmore d'Artagnan"
          required
        />
      </label>

      <label>
        Number
        <input
          type="tel"
          name="number"
          value={formState.number}
          onChange={handleChange}
          pattern="\\+?\d{1,4}?[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}"
          title="Phone number must be digits and can contain spaces, dashes, parentheses and can start with +"
          required
        />
      </label>

      <button type="submit">Add contact</button>
    </form>
  );
}

export default ContactForm;

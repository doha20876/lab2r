import { useState } from 'react';

function FormulaireNom() {
  const [nom, setNom] = useState('');

  function handleChange(e) {
    setNom(e.target.value);
  }

  function handleSubmit(e) {
    e.preventDefault();
    alert(`Le nom saisi est : ${nom}`);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input 
        type="text" 
        value={nom} 
        onChange={handleChange} 
        placeholder="Entrez votre nom"
      />
      <button type="submit">Soumettre</button>
    </form>
  );
}

export default FormulaireNom;
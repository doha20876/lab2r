import { useState } from 'react';

function TexteClic() {
  const [count, setCount] = useState(0);

  const textes = ["Premier clic", "Deuxième clic", "Troisième clic"];

  return (
    <div>
      <p>{textes[count % 3]}</p>
      <button onClick={() => setCount(count + 1)}>Cliquer</button>
    </div>
  );
}

export default TexteClic;
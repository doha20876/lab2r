import { useState, useEffect } from 'react';

function CompteurTitre() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = `Clics: ${count}`;
  }, [count]);

  return (
    <div>
      <p>{count} clics</p>
      <button onClick={() => setCount(count + 1)}>+1</button>
    </div>
  );
}

export default CompteurTitre;
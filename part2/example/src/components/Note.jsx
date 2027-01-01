// Componente di presentazione per il singolo elemento della lista:
// è il modulo figlio che renderizza i dettagli di una singola nota (mentre il genitore esegue .map()).
// Nota: `key` è riservata a React e non arriva dentro le props; per accedere all'id servirebbe una prop dedicata.
function Note({ text }) {
  return <li>{text}</li>
}

// Export di default ES6: permette l'import in altri file con `import Note from './components/Note'`.
export default Note

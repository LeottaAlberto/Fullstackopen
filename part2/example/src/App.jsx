// Import di un modulo ES6 locale: i componenti vanno separati in file dedicati dentro src/components/
// per mantenere App.jsx snello e modulare (Vite risolve automaticamente l'estensione .jsx).
import { useState } from 'react'
import Note from './components/Note'

function App(props) {
  const [notes, setNotes] = useState(props.notes)
  const [newNote, setNewNote] = useState("a new note...");

  // Aggregazione dinamica su una collezione con .reduce():
  // funziona per qualsiasi lunghezza dell'array senza assumere un numero fisso di elementi.
  // Il valore iniziale (0) è obbligatorio quando l'accumulatore è un numero ma gli elementi sono oggetti.
  const importantCount = notes.reduce(
    (count, note) => (note.important ? count + 1 : count),
    0,
  )

  return (
    <>
      <h1>Notes</h1>
      <ul>
        {/* Rendering di collezioni dinamiche con .map(): funziona per qualsiasi lunghezza dell'array.
            L'attributo `key` è obbligatorio e va messo sull'elemento radice restituito dentro .map()
            (<Note key={...} />), NON dentro il componente figlio Note.jsx, perché aiuta React
            a tracciare aggiunte/rimozioni/riordini nella lista (reconciliation). */}
        {notes.map((n) => (
          <Note key={n.id} text={n.content} />
        ))}
      </ul>
      <p>
        Totale note: {notes.length} — Importanti: {importantCount}
      </p>

      <div>
        <form onSubmit={addNote}>
          <input value={newNote} onChange={handlerNoteChange(setNewNote)}/>
          <button type='submit'>save</button>
        </form>
      </div>

    </>
  )
}

function handlerNoteChange(setter) {
  return (event) => {
    const v = event.target.value;
    console.log(v);
    setter(v);
  }
}

function addNote(event) {
  event.preventDefault();
  console.log("button Clicked", event.target);
}

export default App

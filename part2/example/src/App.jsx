// Import di un modulo ES6 locale: i componenti vanno separati in file dedicati dentro src/components/
// per mantenere App.jsx snello e modulare (Vite risolve automaticamente l'estensione .jsx).
import { useState } from 'react'
import Note from './components/Note'

function App(props) {
  const [notes, setNotes] = useState(props.notes)
  const [newNote, setNewNote] = useState("a new note...");
  // Stato booleano per filtrare la lista (true = tutte le note, false = solo importanti)
  const [showAll, setShowAll] = useState(true);

  // Aggregazione dinamica su una collezione con .reduce():
  // funziona per qualsiasi lunghezza dell'array senza assumere un numero fisso di elementi.
  // Il valore iniziale (0) è obbligatorio quando l'accumulatore è un numero ma gli elementi sono oggetti.
  const importantCount = notes.reduce(
    (count, note) => (note.important ? count + 1 : count),
    0,
  )
  
  // Filtro derivato al render con operatore ternario e .filter(): non serve un secondo useState per la lista filtrata
  const notesToShow = showAll ? notes : notes.filter(n => n.important);

  const handlerShoAll = () => {
    setShowAll(!showAll);
  }

  return (
    <>
      <h1>Notes</h1>
      <button onClick={handlerShoAll}>Show All</button>
      <ul>
        {/* Rendering di collezioni dinamiche con .map(): funziona per qualsiasi lunghezza dell'array.
            L'attributo `key` è obbligatorio e va messo sull'elemento radice restituito dentro .map()
            (<Note key={...} />), NON dentro il componente figlio Note.jsx, perché aiuta React
            a tracciare aggiunte/rimozioni/riordini nella lista (reconciliation). */}
        {notesToShow.map((n) => (
          <Note key={n.id} text={n.content} />
        ))}
      </ul>
      <p>
        Totale note: {notes.length} — Importanti: {importantCount}
      </p>

      <div>
        <form onSubmit={addNote(newNote, notes, setNotes, setNewNote)}>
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

// Handler di submit curried: riceve stati/setter dall'esterno e ritorna la callback dell'evento.
function addNote(nNote, notes, setNotes, setNewNotes) {
  return (event) => {    
    // Impedisce il ricaricamento della pagina di default al submit del <form> HTML
    event.preventDefault();
    if (nNote.length == 0) {
      alert("New note must be contain almost one character");
      return null;
    }
    const noteObj = {
      content: nNote,
      important: Math.random() < 0.5,
      id: String(notes.length + 1)
    }

    // Aggiornamento immutabile: .concat() crea un nuovo array senza mutare notes
    setNotes(notes.concat(noteObj));
    setNewNotes("");
  }
}

export default App

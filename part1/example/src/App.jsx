import { useState } from 'react'

// Componente radice: mantiene dati statici e stato reattivo (useState) in un unico punto
// e li distribuisce ai componenti figli tramite props (flusso top-down).
function App() {
  // Dati statici raggruppati in un oggetto singolo con array di oggetti annidato
  const greetingApp = {
    title: 'Greetings',
    author: 'mluukkai',
    friends: [
      { name: 'Bob', surname: 'Jackman', yearsKnown: 5 },
      { name: 'Martins', surname: 'Mistere', yearsKnown: 3 },
    ],
  }

  // Array di stringhe: React può renderizzare direttamente primitive o array di primitive in JSX
  const friendNames = ['Bob', 'Martins']

  // --- STATO CON useState ---
  // 1) Stato primitivo (numero): useState restituisce [valoreCorrente, funzioneSetter].
  //    Chiamare setCounter(nuovoValore) schedula un nuovo render del componente con lo stato aggiornato.
  const [counter, setCounter] = useState(0)

  // 2) Stato come oggetto: in React lo stato NON va mai mutato direttamente (es. clicks.left++).
  //    Si crea sempre un nuovo oggetto copiando le proprietà precedenti con lo spread (...clicks)
  //    e sovrascrivendo solo quella interessata.
  const [clicks, setClicks] = useState({ left: 0, right: 0 })

  // 3) Stato come array: per mantenere l'immutabilità si usa .concat() (che ritorna un nuovo array)
  //    al posto di .push() (che modificherebbe l'array esistente in memoria).
  const [allClicks, setAllClicks] = useState([])

  // --- EVENT HANDLER ---
  // Gli event handler sono funzioni passate come riferimento (onClick={handleCounter}),
  // NON invocate subito (onClick={handleCounter()} eseguirebbe la funzione durante il render!).
  const handleCounter = () => setCounter(counter + 1)

  const handleLeftClick = () => {
    setClicks({ ...clicks, left: clicks.left + 1 })
    // Attenzione: l'aggiornamento di stato è asincrono rispetto alla funzione corrente.
    // Un console.log(allClicks) subito dopo setAllClicks stamperebbe ancora il valore precedente,
    // perché il nuovo valore sarà disponibile solo al prossimo render.
    setAllClicks(allClicks.concat('L'))
  }

  const handleRightClick = () => {
    setClicks({ ...clicks, right: clicks.right + 1 })
    setAllClicks(allClicks.concat('R'))
  }

  // --- EVENT HANDLING REVISITED (funzione che restituisce una funzione) ---
  // Pattern utile per passare parametri a un event handler senza invocarlo al render:
  // logGreeting('Ciao') viene eseguita durante il render, MA restituisce la funzione interna () => ...
  // che verrà eseguita solo al click.
  const makeCounterSetter = (newValue) => () => {
    setCounter(newValue)
  }

  // Equivalente esteso della sintassi curried sopra (utile per capire cosa succede):
  // const makeAction = (label) => {
  //   // Tutto ciò che sta qui fuori gira ad ogni render; la funzione ritornata gira solo al click.
  //   return () => console.log('Azione eseguita:', label)
  // }

  return (
    // Fragment (<>...</>): raggruppa elementi JSX senza introdurre nodi extra nel DOM.
    <>
      <div>
        <Header title={greetingApp.title} />
        <FriendsList friends={greetingApp.friends} />
        <p>Nomi in elenco: {friendNames.join(', ')}</p>
        <Stats friends={greetingApp.friends} />

        <hr />

        <h2>Stato ed Eventi</h2>
        <p>Contatore saluti: {counter}</p>
        <button onClick={handleCounter}>+1 Saluto</button>{' '}
        {/* makeCounterSetter(0) ritorna la funzione () => setCounter(0) da eseguire al click */}
        <button onClick={makeCounterSetter(0)}>Reset</button>{' '}
        <button onClick={makeCounterSetter(10)}>Imposta a 10</button>

        <p>
          Left: {clicks.left} <button onClick={handleLeftClick}>Click Left</button>{' '}
          Right: {clicks.right} <button onClick={handleRightClick}>Click Right</button>
        </p>

        {/* .join(' ') trasforma l'array di stringhe in una stringa leggibile separata da spazi */}
        <p>Storico click: {allClicks.join(' ')}</p>

        <Footer author={greetingApp.author} />
      </div>
    </>
  )
}

// Props destructuring nei parametri ({ title }): evita di ripetere props.title.
function Header({ title }) {
  return <h1>{title}</h1>
}

// Composizione di componenti: FriendsList delega il rendering dei singoli elementi a Hello.
function FriendsList({ friends }) {
  return (
    <div>
      <Hello
        name={friends[0].name}
        surname={friends[0].surname}
        yearsKnown={friends[0].yearsKnown}
      />
      <Hello
        name={friends[1].name}
        surname={friends[1].surname}
        yearsKnown={friends[1].yearsKnown}
      />
    </div>
  )
}

// React non può renderizzare oggetti interi in JSX ("Objects are not valid as a React child"):
// si estraggono e si renderizzano sempre proprietà primitive (stringhe/numeri).
function Hello({ name, surname, yearsKnown }) {
  return (
    <div>
      <p>
        Hello {name} {surname} (amici da {yearsKnown} anni)
      </p>
    </div>
  )
}

function Stats({ friends }) {
  // .map() estrae i numeri; .reduce(..., 0) li somma partendo dal valore iniziale 0
  // (il 0 iniziale evita errori su array vuoti o riducendo oggetti).
  const totalYears = friends
    .map((friend) => friend.yearsKnown)
    .reduce((sum, years) => sum + years, 0)

  return (
    <p>
      Totale amici: {friends.length} — Anni complessivi di amicizia: {totalYears}
    </p>
  )
}

function Footer({ author }) {
  return (
    <div>
      greeting app created by{' '}
      <a href="https://github.com/LeottaAlberto">{author}</a>
    </div>
  )
}

export default App

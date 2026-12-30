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

  // 4) Stato per indice selezionato dinamicamente (es. estrazione casuale da un array)
  const [selectedFriend, setSelectedFriend] = useState(0)

  // 5) Array di contatori inizializzato con zeri (lungo quanto friends):
  //    Array(n).fill(0) evita "buchi" (sparse array con undefined) quando si aggiorna un indice alto.
  const [friendVotes, setFriendVotes] = useState(
    Array(greetingApp.friends.length).fill(0),
  )

  // --- EVENT HANDLER ---
  // Gli event handler sono funzioni passate come riferimento (onClick={handleCounter}),
  // NON invocate subito (onClick={handleCounter()} eseguirebbe la funzione durante il render!).
  const handleCounter = () => setCounter(counter + 1)

  // Parametro di default ES6 (min = 0): evita controlli manuali su undefined.
  // Nota: in onClick va chiamata dentro la callback (() => pickRandomFriend()), MAI passata
  // come valore già calcolato al render, altrimenti il numero non cambierebbe a ogni click.
  const getRandomIndex = (max, min = 0) => Math.floor(Math.random() * (max - min)) + min
  const handleRandomFriend = () => {
    setSelectedFriend(getRandomIndex(greetingApp.friends.length))
  }

  // Aggiornamento immutabile di un singolo elemento di un array in stato:
  // si crea una copia con lo spread ([...friendVotes]) per ottenere un nuovo riferimento in memoria
  // che segnali a React il cambiamento e faccia partire il re-render, poi si modifica solo la copia.
  const handleVoteFriend = () => {
    const copy = [...friendVotes]
    copy[selectedFriend] += 1
    setFriendVotes(copy)
  }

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

  // --- STATO DERIVATO (DERIVED STATE) ---
  // Valori calcolati direttamente durante il render a partire dallo stato esistente:
  // NON serve un useState separato per il totale o le percentuali, perché si aggiornano
  // automaticamente ad ogni re-render evitando stati duplicati o disallineati.
  const totalClicks = clicks.left + clicks.right

  // Funzione pura con guard clause (controllo iniziale per evitare divisioni per zero),
  // confronto stretto (===) e template literal (`...`) per formattare la stringa.
  const formatLeftShare = (left, total) => {
    if (total === 0) return '0%'
    const percentage = Math.round((left / total) * 100)
    return `${percentage}%`
  }

  // Ricerca dell'indice con il valore massimo in un array senza mutarlo (.forEach):
  // restituisce -1 se nessun elemento ha ancora ricevuto voti.
  const getTopFriendIndex = (votes) => {
    let maxVotes = 0
    let topIndex = -1
    votes.forEach((v, i) => {
      if (v > maxVotes) {
        maxVotes = v
        topIndex = i
      }
    })
    return topIndex
  }

  const topFriendIndex = getTopFriendIndex(friendVotes)
  const topFriendName =
    topFriendIndex !== -1 ? greetingApp.friends[topFriendIndex].name : 'Nessuno ancora votato'
  const topFriendVotes = topFriendIndex !== -1 ? friendVotes[topFriendIndex] : 0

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
        {/* Passaggio di event handler come props a un componente figlio riutilizzabile (ActionButton) */}
        <ActionButton onClick={handleCounter} label="+1 Saluto" />{' '}
        {/* makeCounterSetter(0) ritorna la funzione () => setCounter(0) da eseguire al click */}
        <ActionButton onClick={makeCounterSetter(0)} label="Reset" />{' '}
        <ActionButton onClick={makeCounterSetter(10)} label="Imposta a 10" />

        <p>
          Left: {clicks.left} <ActionButton onClick={handleLeftClick} label="Click Left" />{' '}
          Right: {clicks.right} <ActionButton onClick={handleRightClick} label="Click Right" />
        </p>

        {/* Dati derivati calcolati al render da clicks */}
        <p>
          Totale click: {totalClicks} — Quota Left: {formatLeftShare(clicks.left, totalClicks)}
        </p>

        {/* Conditional rendering incapsulato in un componente dedicato */}
        <ClickHistory allClicks={allClicks} />

        {/* Selezione casuale da un array con calcolo dell'indice al momento del click */}
        <p>
          Amico in evidenza: {greetingApp.friends[selectedFriend].name} (voti:{' '}
          {friendVotes[selectedFriend]}){' '}
          <ActionButton onClick={handleVoteFriend} label="Vota amico" />{' '}
          <ActionButton onClick={handleRandomFriend} label="Estrai amico casuale" />
        </p>

        {/* Valore derivato calcolato con .forEach + componente con prop di default (isShow = true) */}
        <OptionalMessage text={`Amico più votato: ${topFriendName}`} />
        <OptionalMessage
          isShow={topFriendIndex !== -1}
          text={`Voti ricevuti dal primo in classifica: ${topFriendVotes}`}
        />

        <Footer author={greetingApp.author} />
      </div>
    </>
  )
}

// Conditional rendering: il componente decide cosa mostrare in base ai dati ricevuti.
// Con un early return (`if (...) return ...`), se non ci sono ancora eventi evitiamo
// di renderizzare una riga vuota o statistiche poco significative.
function ClickHistory({ allClicks }) {
  if (allClicks.length === 0) {
    return <p>Storico click: premi Left o Right per iniziare.</p>
  }

  // .join(' ') trasforma l'array di stringhe in una stringa leggibile separata da spazi
  return <p>Storico click: {allClicks.join(' ')}</p>
}

// Componente bottone riutilizzabile: riceve l'event handler tramite prop (onClick)
// e lo passa direttamente al <button> nativo come riferimento, senza invocarlo.
function ActionButton({ onClick, label }) {
  return <button onClick={onClick}>{label}</button>
}

// Prop con valore di default (isShow = true) e conditional rendering con `return null`:
// in React restituire `null` indica esplicitamente di non renderizzare alcun nodo nel DOM.
function OptionalMessage({ text, isShow = true }) {
  if (!isShow) {
    return null
  }
  return <p>{text}</p>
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

  // Quando un componente figlio (StatRow) restituisce un <tr>, il genitore deve sempre
  // racchiuderlo in <table> e <tbody> (o <thead>): mettere <tr> direttamente dentro <table>
  // genera un warning di React per struttura HTML non valida.
  return (
    <table>
      <thead>
        <tr>
          <th>Metrica</th>
          <th>Valore</th>
        </tr>
      </thead>
      <tbody>
        <StatRow label="Totale amici" value={friends.length} />
        <StatRow label="Anni complessivi di amicizia" value={totalYears} />
      </tbody>
    </table>
  )
}

// Componente riga di tabella: incapsula <tr> e <td> lasciando <table>/<tbody> al genitore.
function StatRow({ label, value }) {
  return (
    <tr>
      <td>{label}</td>
      <td>{value}</td>
    </tr>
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

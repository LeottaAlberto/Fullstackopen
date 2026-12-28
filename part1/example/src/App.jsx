function App() {

  const friends = [
    { name: "Bob", surname: "Jackman" },
    { name: "Martins", surname: "Mistere"}
  ]

  const f = ["Bob", "Martins"]

  return (
    // Fragment
    <> 
      <div>
        <h1>Greetings</h1>
        <Hello name={friends[0].name} surname={friends[0].surname}/>
        <Hello name={friends[1].name} surname={friends[1].surname}/>
        <p>{f}</p>
        <Footer2/>
      </div>
    </>
  )
}

function Hello(props) {
  return (
    <div>
      <p>Hello {props.name} {props.surname}</p>
    </div>
  )
}

function Footer2() {
  return (
    <div>
      greeting app created by <a href='https://github.com/LeottaAlberto'>mluukkai</a>
    </div>
  )
}

export default App

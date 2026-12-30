import { useState } from 'react'

function App() {
  const [goodCounter, setGood] = useState(0);
  const [neutralCounter, setNeutral] = useState(0);
  const [badCounter, setBad] = useState(0);

  return (
    <>
      <Title text="Give Feedback!"/>
      <Button onClick={() => counterHandler("Good", goodCounter, setGood)} name={"Good"}/>
      <Button onClick={() => counterHandler("Neutral", neutralCounter, setNeutral)} name={"Neutral"}/>
      <Button onClick={() => counterHandler("Bad", badCounter, setBad)} name={"Bad"}/>
      <Title text="Statistics"/>
      <DisplayStats text="Good" stat={goodCounter} />
      <DisplayStats text="Neutral" stat={neutralCounter} />
      <DisplayStats text="Bad" stat={badCounter} />
    </>
  )
}

function Title({text}) {
  return (<h1>{text}</h1>);
}

function Button({name, onClick}) {
  return (<button onClick={onClick}>{name}</button>);
}

function DisplayStats({text, stat}) {
  return (
    <div>
      <p>{text}: {stat}</p>
    </div>
  )
}

function counterHandler(name, counter, setter) {
  console.log("Pre " + name +": ", counter);
  const nv = counter+1;
  setter(nv);
  console.log("Post " + name + ": ", nv);
}

export default App

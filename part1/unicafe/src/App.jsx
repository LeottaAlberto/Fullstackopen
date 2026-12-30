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
      <Statistics goodC={goodCounter} neutralC={neutralCounter} badC={badCounter}/>
      </>
  )
}

function Title({text}) {
  return (<h1>{text}</h1>);
}

function Button({name, onClick}) {
  return (<button onClick={onClick}>{name}</button>);
}

function StatisticLine({text, stat}) {
  return (
    <tr>
      <td>{text}</td>
      <td>{stat}</td>
    </tr>
  )
}

function Statistics({goodC, neutralC, badC}) {

  const t = getTotalCount(goodC, neutralC, badC);

  if(t == 0) {
    return (<>
    <Title text="Statistics"/>
    <p>No Feedback given</p></>
    );

  }

  return (
    <>
      <Title text="Statistics"/>
      <table>
        <thead>
          <tr>
            <TableTitleCol title={"Stat Name"}/>
            <TableTitleCol title={"Stat Value"}/>
          </tr>
        </thead>
        <tbody>
          <StatisticLine text="Good" stat={goodC} />
          <StatisticLine text="Neutral" stat={neutralC} />
          <StatisticLine text="Bad" stat={badC} />
          <StatisticLine text="All" stat={t} />
          <StatisticLine text="Average" stat={getAvarage(goodC, neutralC, badC)} />
          <StatisticLine text="Positive" stat={getPositivePerc(goodC, neutralC, badC)} />
        </tbody>
      </table>
    </>
  )
}

function TableTitleCol({title}) {
  return (<th>{title}</th>);
}

function counterHandler(name, counter, setter) {
  console.log("Pre " + name +": ", counter);
  const nv = counter+1;
  setter(nv);
  console.log("Post " + name + ": ", nv);
}

function getAvarage(goodC, neutralC, badC) {
  const t = getTotalCount(goodC, neutralC, badC);

  if (t == 0)
    return 0;

  return (goodC - badC) / t;
}

function getPositivePerc(goodC, neutralC, badC) {
  const t = getTotalCount(goodC, neutralC, badC);

  if (t == 0)
    return "0%";

  return `${goodC / t * 100}%`;
}

function getTotalCount(goodC, neutralC, badC) {
  return goodC + neutralC + badC;
}

export default App

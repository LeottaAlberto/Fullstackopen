import { useState } from 'react'

function App() {
  const anecdotes = [
    'If it hurts, do it more often.',
    'Adding manpower to a late software project makes it later!',
    'The first 90 percent of the code accounts for the first 90 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.',
    'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
    'Premature optimization is the root of all evil.',
    'Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.',
    'Programming without an extremely heavy use of console.log is same as if a doctor would refuse to use x-rays or blood tests when diagnosing patients.',
    'The only way to go fast, is to go well.'
  ]
   
  const [selected, setSelected] = useState(0)
  const [votes, setVotes] = useState(Array(anecdotes.length).fill(0));

  return (
    <>
      <Display text={anecdotes[selected]}/>
      <Display text={`Has ${getVotes(selected, votes)} votes`}/>
      <Button name={"Vote"} onClick={() => handlerAddVote(selected, votes, setVotes)}/>
      <Button 
        name={"Next Anecdote"} 
        onClick={() => handlerChangeAnecdotes(setSelected, getRandomNumber(anecdotes.length))}
      />
    </>
  )
}

function Button({name, onClick}) {
  return (<button onClick={onClick}>{name}</button>);
}

function Display({text}) {
  return (<p>{text}</p>);
}

function handlerChangeAnecdotes(setter, nv) {
  setter(nv)
}

function handlerAddVote(index, votes, setter) {
  const c = [...votes];
  c[index] = c[index] == undefined ? 1 : c[index] + 1;
  setter(c);  
}

function getRandomNumber(max, min = 0) {
  return Math.floor(Math.random() * max) + min;
}

function getVotes(index, votes) {
  return votes[index] == undefined ? 0 : votes[index];
}

export default App

function App() {
  const course = "Half Stack application development";

  const part1 = {name: "Fundamentals of React", exercises: 10};
  const part2 = {name: "Using props to pass data", exercises: 7};
  const part3 = {name: "State of a component", exercises: 14};

  return (
    <div>
      <Header course={course}/>
      <Content part1={part1} part2={part2} part3={part3}/>
      <Total ex1={part1.exercises} ex2={part2.exercises} ex3={part3.exercises}/>
    </div>
  );
}

function Header(props) {
  return (
  <div>
    <h1>{props.course}</h1>
  </div>
  );
}

function Content(p) {

  return (
  <div>
    <Part name={p.part1.name} exercises={p.part1.exercises}/>
    <Part name={p.part2.name} exercises={p.part2.exercises}/>
    <Part name={p.part3.name} exercises={p.part3.exercises}/>
  </div>
  );
}

function Total(props) {
  return (
  <div>
    <p>Number of exercises {props.ex1 + props.ex2 + props.ex3} </p>
  </div>
  );
}

function Part(p) {
  return (
    <div>
      <p>{p.name} {p.exercises}</p>
    </div>
  );
}

export default App

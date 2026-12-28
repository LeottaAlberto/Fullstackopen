function App() {
  const course = "Half Stack application development";

  const parts = [
    {name: "Fundamentals of React", exercises: 10},
    {name: "Using props to pass data", exercises: 7},
    {name: "State of a component", exercises: 14}
  ];

  return (
    <div>
      <Header course={course}/>
      <Content parts={parts}/>
      <Total parts={parts}/>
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
  const parts = p.parts

  return (
  <div>
    <Part name={parts[0].name} exercises={parts[0].exercises}/>
    <Part name={parts[1].name} exercises={parts[1].exercises}/>
    <Part name={parts[2].name} exercises={parts[2].exercises}/>
  </div>
  );
}

function Total(p) {
  const total = p.parts.map(p => p.exercises).reduce((e, v) => e + v, 0);

  return (
  <div>
    <p>Number of exercises {total} </p>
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

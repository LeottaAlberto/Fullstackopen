function App() {
  const course = "Half Stack application development";
  const part1 = "Fundamentals of React";
  const exercises1 = 10;
  const part2 = "Using props to pass data";
  const exercises2 = 7;
  const part3 = "State of a component";
  const exercises3 = 14;

  return (
    <div>
      <Header course={course}/>
      <Content 
        part1={{txt: part1, ex: exercises1}}
        part2={{txt: part2, ex: exercises2}}
        part3={{txt: part3, ex: exercises3}} 
      />
      <Total ex1={exercises1} ex2={exercises2} ex3={exercises3}/>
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

function Content(props) {
  return (
  <div>
    <Part txt={props.part1.txt} ex={props.part1.ex}/>
    <Part txt={props.part2.txt} ex={props.part2.ex}/>
    <Part txt={props.part3.txt} ex={props.part3.ex}/>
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

function Part(props) {
  return (
    <div>
      <p>{props.txt} {props.ex}</p>
    </div>
  );
}

export default App

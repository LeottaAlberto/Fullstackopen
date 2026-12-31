import Part from "./Part";

function Content({parts}) {
    return (
        <div>
            {parts.map(p => <Part key={p.id} name={p.name} exercises={p.exercises}/>)}
        </div>
    );
}

export default Content;
import Content from "./Content";
import Header from "./Header";

function Course({course}) {
    return (
        <>
            <Header title={course.name}/>
            <Content parts={course.parts}/>
        </>
    )
}

export default Course;
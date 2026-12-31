import Content from "./Content";
import SubHeader from "./SubHeader";

function Course({course}) {
    
    const parts = course.parts;
    const totalExs = parts.reduce((i, v) => i + v.exercises, 0);

    return (
        <>
            <SubHeader title={course.name}/>
            <Content parts={parts}/>
            <p><strong>Total of {totalExs} exercises</strong></p>
        </>
    )
}

export default Course;
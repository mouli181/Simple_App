function Child(props){
    return (
        <div>
            <h2>Hello from child</h2>
            <h2>{props.m}</h2>
            <h1>{props.num}</h1>
        </div>
    );
}
export default Child
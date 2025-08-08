import Child from "./child";

function Parent(){
    const message = "Hello from the parent"
    const mynum = 20125
    return(
        <div>
            <Child m={message} num={mynum} />
        </div>
    );
}

export default Parent
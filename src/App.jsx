import { useState } from "react";
const [x,setx] = useState(0);
const app = () => {
    
    const clicked = () =>{
        let name = 'Rainer';
        alert('clicked');
        alert(name);
        setx(x+1);
    }

    return(
        <div>
            <button onClick={() => { clicked()}}>Click Here</button>
        </div>
    )
}

export default app;
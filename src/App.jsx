const app = () => {
        
    let x = 0;
        const clicked = () => {
            alert("You Clicked Me");
        }

        return(

            
            <div>
                {x}
                <button onClick={ () => {clicked()}}>Click Me</button>
            </div>
        )
}

export default app




// const App = () => {

//   const btnClick = () => {
//     alert("You Clicked Me")
//   }
  
//   return (
//     <div>
//      <button onClick={ () => { btnClick()}}>Click Me</button>
//     </div>
//   )
// }

// export default App
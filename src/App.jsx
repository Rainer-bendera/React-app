const App = () => {

  const btnClick = () => {
    console.log("You Clicked Me")
  }
  
  return (
    <div>
     <button onClick={ () => { btnClick()}}></button>
    </div>
  )
}

export default App
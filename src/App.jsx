
export const App = () => {

  let users = ["user1", "user2", "user3"]
  return (
    <div>

      {users.map((user) => {return <h2>{user}</h2>})}
    </div>
  )
}

export default App
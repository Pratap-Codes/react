import Login from "./Components/Login"
import Profile from "./Components/Profile"
import UsereContextProvider from "./Context/UsereContextProvider"

function App() {
  return (
    <UsereContextProvider>
    <h2>Hello</h2>
      <Login />
      <Profile />
    </UsereContextProvider>
  )
}

export default App

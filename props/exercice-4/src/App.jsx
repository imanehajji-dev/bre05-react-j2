import './App.css'
import User from './User.jsx';

function App() {
    let users = [
    {
        firstName : "Alain",
        lastName: "Terieur",
        email : "alain.terieur@inlook.com"
    },
    {
        firstName : "Alex",
        lastName: "Terieur",
        email : "alex.terieur@outlook.com"
    },
];

  return (
      <ul>
          {/* Je fais une boucle sur le tableau users */}
          {/* et j'envoie chaque objet du tableau en props */}
          {users.map((user, i) => <li key={i}><User identity={user} /></li>)}
      </ul>
  )
}

export default App;

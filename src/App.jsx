
import './App.css'
import{List} from './List';

function App() {
  const wishList = [
    {id: 1, value: "Speaker"},
    {id: 2, value: "Keyboard"},
    {id: 3, value: "Car"},
    {id: 4, value: "Headphones"},
    {id: 5, value: "Monitor"},

  ];
  return (
    <div> 
      <header className = "website-header">
        <h2>Wish List</h2>
      </header>
      <List item={wishList}/>
    </div>
  );

}

export default App

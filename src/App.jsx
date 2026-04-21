
import './App.css'
import{List} from './List';

function App() {
  const wishList = [
    {id: 1, value: "Speaker"},
    {id: 2, value: "Key board"},
    {id: 3, value: "Car"}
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

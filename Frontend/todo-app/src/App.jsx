import { use, useEffect, useState } from 'react'
import './App.css'

function App() {
  const [tasks, setTask] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect( () => {
    async function getTasks() {
      try {
        const response = await fetch('http://localhost:8080/todo/api/tasks');
        
        if(!response.ok)
          throw new Error('failed to fetch data');

        const data = await response.json();

        setTask(data);

        console.log(tasks);

      } 
      catch (error) {
        console.log('Error: ' , error);
      }
      finally{
        setLoading(false);
      }
    }

    getTasks();
  }, []);

  if(loading)
    return <h3>Loading...</h3>;

  if(error)
    return <h3>Failed to load data. Error: {error}</h3>;

  return <>
    <h2>Tasks</h2>
    <ul>
      {tasks.map((product) => (
           <li key={product.id}>
                   {product.name}
           </li>
      ))}
      
    </ul>
  </> 
}

export default App;

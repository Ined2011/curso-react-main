import Counter from './componentes/Counter'

const Counter = () => {
  const [count, setCount] = useState(0);

  return (
   <div>
    <p>El Contador está en: {count}</p>
    <button onClick={() => setCount(count + 1)}>Incrementar</button>
    <button onClick={() => setCount(count - 1)}>Decrementar</button>

   </div>
      
  )
}

export default Counter;
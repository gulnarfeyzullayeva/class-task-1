import { useState } from "react";

function App() {
    const [count, setCount] = useState(0);
    const [student, setStudent] = useState([]);

    const handleCount =()=>{
      if(student.trim() !== ""){
        setCount(count + 1);
      }
    }
    const handleStudent =()=>{
      setStudent("");
    }
  return (
    <div>
      <div>
        <h1>Telebe siyahisi</h1>
        <p>Umumi telebe sayi: {count}</p>
        <input type="text" placeholder="Telebenin adi" value={student} onChange={(e) => setStudent(e.target.value)}/>
        <button onClick={handleCount}>Elave et</button>
      </div>
      <div>
        <ol>
          {student.map((student) => (
            <li key={student}>
              {student}
              <button onClick={handleStudent}>Sil</button>
            </li>
          ))}
        </ol>
        
      </div>
    </div>
  )
}

export default App

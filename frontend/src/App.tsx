import { BrowserRouter,Route,Routes } from 'react-router-dom'
import { Landing } from './screens/Landing'
import { Game } from './screens/Game'
import './App.css'

function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
    <div className='h-screen bg-slate-950'>
     <BrowserRouter>
     <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/game" element={<Game/>} />
        {/* <Route path="/contact" element={<Contact />} /> */}
        {/* Add more routes as needed */}
     </Routes>
     </BrowserRouter>
     </div>
    </>
  )
}

export default App

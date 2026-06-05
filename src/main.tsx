
import ReactDOM from 'react-dom/client'
import CounterApp from './App'
import RandomNumberGenerator from './random'
import './index.css'


const root = ReactDOM.createRoot(document.getElementById('root')!)
root.render(<>
<div className="projectTitle">
  <h1>React Counter and Random Number Generator</h1>
  </div>
<div className="main"> 
  <CounterApp />
  <RandomNumberGenerator />
  </div>
  </>
)

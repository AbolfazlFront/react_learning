import { createRoot } from 'react-dom/client'

createRoot(document.getElementById('root')).render(

  <div>
    <span style={
      {
        display:"block",
        backgroundColor : "#000",
        width:"200px",
        height:"200px",
        boxShadow : "0 0 10px 5px #111",
      }
    }>

    </span>
  </div>

)

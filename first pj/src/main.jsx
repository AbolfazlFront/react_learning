import { createRoot } from 'react-dom/client'

var test = "test text";

createRoot(document.getElementById('root')).render(<div>
  <span className='className'>hello world</span>
  <img />
  <br />
  {test}
  <br />
  <input style={
    {
      backgroundColor:"aqua",
      width:"120px"
    }
  } />
</div>)

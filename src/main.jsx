import { render } from 'preact'
import { createRoot } from 'react-dom/client'
import App from './app'
// import './index.css'



// render(<App />, document.getElementById('app')).render(
    
//     <>
//     <Main/>
//     </>
// )
createRoot(document.getElementById('app')).render( 
    <App/>
  )




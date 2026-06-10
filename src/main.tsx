import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import MyCity from "./components/MyCity.tsx";
import MyBook from "./components/MyBook.tsx";
// import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/*<App />*/}
      <MyBook/>
      <MyCity/>

  </StrictMode>,
)

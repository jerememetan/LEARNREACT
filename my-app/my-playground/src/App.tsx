import {BrowserRouter, Routes, Route} from 'react-router-dom'
import './App.css'
import Page1 from './Pages/page1'
import Page2 from './Pages/page2'
import NotFound from './Pages/404'
import MainLayout from './Pages/MainLayout'
function App() {


  return (
    <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path='/1' element={<Page1/>}></Route>
            <Route path='/2' element={<Page2/>}></Route>
          </Route>
        <Route path='/*' element={<NotFound/>}></Route>
        </Routes>

    </BrowserRouter>

  )
}

export default App

import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css'
import Home from './pages/Home/Home';
import 'sd-ui-library/index.css'
import View from './pages/Notes/View/View';
import Create from './pages/Notes/Create/Create';

const App = () => {
  return <BrowserRouter>
    <Routes>
      <Route element={<Home/>} path='/'/>
      <Route element={<View/>} path='/view/:id'/>
      <Route element={<Create/>} path='/create'/>
    </Routes>
  </BrowserRouter>
}

export default App;
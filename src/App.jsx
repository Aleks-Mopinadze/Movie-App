import Home from './pages/Home.jsx';
import {Routes, Route} from 'react-router-dom';
import './css/App.css'
import Favorites from "./pages/Favorites.jsx";
import NavBar from "./components/NavBar.jsx";
import {MovieProvider} from "./context/movieContext.jsx";


function App() {


    return (
        <MovieProvider>
            <div>
                <NavBar/>
                <main className='main-content'>
                    <Routes>
                        <Route path='/' element={<Home/>}/>
                        <Route path='/favorites' element={<Favorites/>}/>
                    </Routes>
                </main>
            </div>
        </MovieProvider>
    )
}

export default App

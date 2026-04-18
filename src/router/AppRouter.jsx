import { BrowserRouter, Routes, Route } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import Home from '../pages/Home'
import Posts from '../pages/Posts'
import Pokemons from '../pages/Pokemons'

const AppRouter = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path='/' element={<MainLayout />}>
                    <Route index element={<Home />}></Route>
                    <Route path='posts' element={<Posts />}></Route>
                    <Route path='pokemons' element={<Pokemons />}></Route>
                </Route>
            </Routes>
        </BrowserRouter>
    )
}

export { AppRouter }
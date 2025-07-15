import { Home } from '@/pages/Home'
import { Route, Routes } from 'react-router-dom'
import Basket from '@/pages/Basket'
import Profile from '@/pages/Profile'

export default function AppRoutes() {
    return (
        <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/basket' element={<Basket />} />
            <Route path='/profile' element={<Profile />} />
            <Route path='/profile/:params' element={<Profile />} />
        </Routes>
    )
}

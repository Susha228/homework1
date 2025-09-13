import { Outlet } from 'react-router-dom'
import { NavLink } from 'react-router-dom'
import './layout.css'

function Layout() {
    return (
        <div className='container'>
            <div className="layout">
                <NavLink to={'/cats'} className={({ isActive }) => isActive ? 'active-button cats-button' : 'cats-button'}>
                    Cats
                </NavLink>
                <NavLink to={'/dogs'} className={({ isActive }) => isActive ? 'active-button dogs-button' : 'dogs-button'}>
                    Dogs
                </NavLink>
            </div>
            <Outlet />
        </div>
    )
}

export default Layout
import { Outlet } from 'react-router-dom'
import { NavLink } from 'react-router-dom'
import './layout.css'

function Layout() {
    return (
        <div className='container'>
            <div className="layout">
                <NavLink to={'/cats'}>
                    <button className='cats-button'>Cats</button>
                </NavLink>
                <NavLink to={'/dogs'}>
                    <button className='dogs-button'>Dogs</button>
                </NavLink>
            </div>
            <Outlet />
        </div>
    )
}

export default Layout
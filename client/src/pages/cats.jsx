import './cats.css'
import axios from 'axios'
import { useEffect } from 'react'
import { useState } from 'react'

function Cats() {
    const [cats, setCats] = useState([])

    useEffect(() => {
        CatsUlFunction()
    }, [])

    const CatsUlFunction = async () => {
        let ANIMALS = await axios.get('http://localhost:3000/animals')
        let CATS = await ANIMALS.data.filter(el => el.type == 'cat')
        setCats(CATS)
    } 

    return (
        <div className="cats">
            <h1 className='cats-h1'>Selected category</h1>
            <ul className='cats-ul'>
                {cats.map(el => {
                    return <li className='cat'>{el.name} - {el.description}</li>
                })}
            </ul>
        </div>
    )
}

export default Cats
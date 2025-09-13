import './dogs.css'
import axios from 'axios'
import { useEffect } from 'react'
import { useState } from 'react'

function Dogs() {
    const [dogs, setDogs] = useState([])

    useEffect(() => {
        DogsUlFunction()
    }, [])

    const DogsUlFunction = async () => {
        let ANIMALS = await axios.get('http://localhost:3000/animals')
        let DOGS = await ANIMALS.data.filter(el => el.type == 'dog')
        setDogs(DOGS)
    }

    return (
        <div className="dogs">
            <h1 className='dogs-h1'>Selected category</h1>
            <ul className='dogs-ul'>
                {dogs.map(el => {
                    return <li className='dog'>{el.name} - {el.description}</li>
                })}
            </ul>
        </div>
    )
}

export default Dogs
import { faCartShopping } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import axios from 'axios';
import React, { useEffect, useState } from 'react'

const Header = () => {
    const [cafeName, setCafeName] = useState("")

    useEffect(() => {
        axios.get('https://zartek-task.vercel.app/api/resto-cafe').then((res) => {
           setCafeName(res.data.data[0].restaurant_name)

        }).catch((err) => {
            console.log(err);

        })
    }, [])


    return (
        <div className='md:px-10 px-5 my-5 flex justify-between text-gray-500'>

            <h2 className='text-xl '>{cafeName}</h2>
            <div className='flex items-center'>
                <p className='me-3'>My Orders</p>
                <div className='relative'>
                    <FontAwesomeIcon icon={faCartShopping} className='text-2xl' />

                    <div className='bg-red-500 text-white rounded-full absolute bottom-4 left-4 w-5 h-5 flex items-center justify-center text-xs'>
                        0
                    </div>
                </div>

            </div>

        </div>
    )
}

export default Header
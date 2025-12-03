import React, { useEffect, useState } from 'react'
import axios from 'axios';

const Content = () => {

    const [categories, setCategories] = useState([])
    const [allDishes, setAllDishes] = useState([])
    const [displayCategory,setDisplayCategory] = useState("")

    useEffect(() => {
        axios.get('https://zartek-task.vercel.app/api/resto-cafe').then((res) => {
            const menu_list = res.data.data[0].table_menu_list.map((item) => (item.menu_category))
            setCategories(menu_list)
        
            setAllDishes(res.data.data[0].table_menu_list[0].category_dishes);
            
            // setAllDishes(res.data.data[0].table_menu_list)




        }).catch((err) => {
            console.log(err);

        })
    }, [])

    const getCategoryValue = (category)=>{
        setDisplayCategory(category)
    }



    const [activeCategory, setActiveCategory] = useState(categories[0]);
    return (
        <div className=' md:px-10 p-5'>
            {/* category */}

            <div className="overflow-x-hidden border-b border-gray-300 ">
                <div className='overflow-x-auto whitespace-nowrap scrollbar-hide'>

                    <ul className="flex justify-evenly">

                        {
                            categories.map((category) => {
                                const isActive = activeCategory == category;

                                return (
                                    <li
                                        key={category}
                                        className="px-6 py-3 cursor-pointer flex flex-col items-center relative"
                                        onClick={() =>{ setActiveCategory(category),getCategoryValue(category)}}
                                    >
                                        {/* Category Name */}
                                        <span className={`text-base  ${isActive ? 'text-red-600' : 'text-gray-600'} whitespace-nowrap`}>
                                          {category}
                                        </span>


                                        {isActive && (
                                            <div className={`absolute bottom-0 left-0 w-full h-1 bg-red-600 `}></div>
                                        )}
                                    </li>
                                );
                            })}
                    </ul>




                </div>
            </div>

            {
                displayCategory &&
                allDishes.length > 0 ?
                    allDishes.map((dish,index) => (
                        <div key={index} className='my-5 shadow p-3 border-b border-gray-300'>
                            <div className="grid grid-cols-4 ">
                                <div className="col-span-3 ">
                                    <h2 className='font-bold text-xl'>{dish?.dish_name}</h2>
                                    <p className='font-bold'><span>{dish?.dish_currency}</span> {dish?.dish_price}</p>
                                    <p className='text-gray-500'>{dish?.dish_description} </p>

                                </div>

                                <div className="col-span-1 flex justify-between">
                                    <h6 className='font-bold'>{dish?.dish_calories} calories</h6>
                                    <img style={{ width: '100px', height: '100px' }} className='object-cover rounded' src={dish?.dish_image} alt="" />

                                </div>
                            </div>

                            <div className="bg-green-600 px-3 py-1 flex w-20 justify-between text-white rounded-full items-center">
                                <button>-</button>
                                <span>0</span>
                                <button>+</button>
                            </div>
                            <p className='text-red-600 my-2'>Customization Available</p>
                        </div>
                    ))
                    :
                    <p>No Dishes available in this category!</p>
           }
        </div>
    )
}

export default Content
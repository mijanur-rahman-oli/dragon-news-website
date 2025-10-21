import React, { use } from 'react'
import { NavLink, useLoaderData } from 'react-router'

const categoryPromise = fetch("/categories.json").then(res => res.json())

const Categories = () => {

    const data = use(categoryPromise);



    return (
        <div>

            <h1 className='font-bold pb-2'>Categories({data.length})</h1>
            <div className='grid grid-cols-1 mt-5 gap-3'>
                {
                  data.map(category => <NavLink
                  key={category.id}
                  className={"btn bg-base-100 border-0 p-3 hover:bg-base-200 font-semibold text-accent"}
                 to={`/category/${category.id}`}
                  >
                  {category.name}</NavLink>)
                }
            </div>

        </div>
    )
}

export default Categories

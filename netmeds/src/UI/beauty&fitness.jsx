// import React from 'react';
// import Data from '../Services/health library/all.json'
// import {Card,CardBody,CardHeader, CardTitle } from "reactstrap";
// const All = () => {
//     return (
//         <div className='flex grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 
//         lg:grid-cols-3 gap-6 p-4 cursor-pointer rounded-xl shadow-lg border-transparent'>
//             {
//                 Data.map(post => {
//                     return (
//                         <div key={post.id} >
//                              <Card>
//                             <img src={post.title} 
//                             className="object-cover overflow-hidden p-2 rounded-xl shadow"/>
//                             <CardTitle className='font-bold p-2'>{post.title}
//                             <a href={post.items}className='text-decoration-none p-0'></a>
//                             </CardTitle>
//                            {/* <CardBody>{post.Description}
//                             <a href={post.link}className='text-decoration-none p-0'>...Read more</a>
//                             </CardBody>                             */}
//                         </Card>
//                         </div>
//                     )
//                 })
//             }

//         </div>
//     );
// };

// export default All;

import React from "react";
import beauty_fitnessData from '../Services/health library/beauty&fitness.json'

const Beauty_fitness = () => {
  const category =beauty_fitnessData.healthLibrary.categories[0];
    // const category = healthLibraryData.healthLibrary.categories[0];


  return (
    <div className="max-w-7xl mx-auto px-4 py-6">

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {category.items.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-40 object-cover"
            />

            <div className="p-4">
              <h2 className="text-base font-bold mb-2">
                {item.title}
              </h2>

              <p className="text-sm text-gray-600 mb-4">
                {item.Description}
              </p>

              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-teal-600 hover:underline"
              >
                Read More 
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Beauty_fitness;

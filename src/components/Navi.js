import React from 'react'

// export default function Navi(props) {
//     return (
//         <div style={{
//             backgroundColor: 'deepskyblue',
//             marginTop: 20
//         }}>
//             <h2>Navi Component</h2>

//             <h1>Name is {props.name}</h1>
//             <h1>Age is {props.age}</h1>
//         </div>
//     )
// }

import "./Navi.css"
import { Title } from '../App'

export default function Navi({name,age,data}) {
    return (
        <div style={{
            backgroundColor: 'purple',
            marginTop: 20
        }}>
            <h2>Navi Component</h2>

            <Title className='title'>Name is {name}</Title>
            <Title>Age is {age}</Title>
            <Title>Data is {data}</Title>
        </div>
    )
}

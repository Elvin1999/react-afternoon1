import React from 'react'

export default function ProductItem({ product }) {

    const isExpensive = product.price > 1800;

    return (
        <div style={{ backgroundColor: isExpensive ? 'springgreen' : 'yellow' }} >
            <h1 >Product detail</h1>
            <h2>Id : {product.id}</h2>
            <h2>Title : {product.title}</h2>
            <h2>Price : {product.price}$</h2>
            <hr />
        </div>
    )
}

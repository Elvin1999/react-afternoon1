
// export default function App() {

import Navi from "./components/Navi";
import ProductItem from "./components/ProductItem";



//   let name = "Step IT Academy";
//   let age = 50;

//   //jsx code
//   return (
//     <section>
//       <h1>Hello React Technology</h1>
//       <h1>
//         Hello {name}
//       </h1>
//       <h2>
//         Our academy is {age} years old
//       </h2>
//     </section>
//   )
// }


// import Navi from "./components/Navi";

// export default function App() {

//   let name = "Elvin";
//   let age = 28;

//   //jsx code
//   return (
//     <section style={{ padding: 10, backgroundColor: 'lightcoral' }}>
//       <h1>Hello React Technology</h1>

//       <Navi name={name} age={age} data={111} />

//       <h3>React Lesson 1</h3>
//     </section>
//   )
// }


// let product1 = {
//   id: 1,
//   title: "PS 5",
//   price: 1650
// };

// let product2 = {
//   id: 2,
//   title: "Iphone DUO",
//   price: 5250
// };


// let product3 = {
//   id: 3,
//   title: "Samsung Galaxy S26",
//   price: 1890
// };

// export default function App() {

//   return (
//     <section style={{ padding: 10, backgroundColor: 'lightcoral' }}>
//       <hr />

//       <ProductItem product={product1} />
//       <ProductItem product={product2} />
//       <ProductItem product={product3} />


//     </section>
//   )
// }



// let product1 = {
//   id: 1,
//   title: "PS 5",
//   price: 1650
// };

// let product2 = {
//   id: 2,
//   title: "Iphone DUO",
//   price: 5250
// };


// let product3 = {
//   id: 3,
//   title: "Samsung Galaxy S26",
//   price: 1890
// };

// let products = [product1, product2, product3];

// export default function App() {

//   return (
//     <section style={{ padding: 10 }}>
//       <hr />

//       {/* {
//         products.map((prod) => (
//             <ProductItem product={prod} />
//         ))
//       } */}

//       {/* {
//         products.map((prod) => (
//           <div>
//             <h1>Test . . . </h1>
//             <ProductItem product={prod} />
//           </div>
//         ))
//       } */}

//       {
//         products.map((prod) =>
//           <ProductItem key={prod.id} product={prod} />
//         )
//       }


//     </section>
//   )
// }


import styled from "styled-components";



export const Title = styled.h1`
  color:deepskyblue;
  font-size:3em;
`;

export default function App() {
  const data = 100;



  let Container = styled.section`
  padding:15px;
  background-color:${data > 100 ? 'yellow' : 'pink'};
  text-align:center;
`;
  return (
    <Container>
      <Navi />
      <Title>Hello World</Title>
      <Title>Hello React</Title>
    </Container>
  )
}
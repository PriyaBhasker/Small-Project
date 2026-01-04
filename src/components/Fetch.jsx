import React, { useEffect, useState } from 'react'
import './style.css'
function Fetch() {
    const [product, setProduct] = useState([]);
    const [page, setPage] = useState(1);

    useEffect(() => {
        const fetchproduct = async () => {
            const res = await fetch('https://dummyjson.com/products');
            const data = await res.json();
            console.log(setProduct(data.products));

            // if (data && data.products) {
            //     setProduct(data.products);
            // }
        };

        fetchproduct();
    }, [])

    function selectpageHandler(selectedpage){
        if(
            selectedpage >= 1 && selectedpage <= product.length /10 && selectedpage !== page
        )
           setPage(selectedpage)
    };
    return (
        <div>
            {product.length > 0 && (
                <div className='products'>
                    {
                        product.slice(page * 10 - 10, page * 10).map((prod) => (
                            <span className='product__single' key={prod.id}>
                                <img src={prod.thumbnail} alt={prod.title} />
                                <p>{prod.title}</p>
                            </span>
                        ))
                    }

                </div>
            )}

            {
                product.length > 0 && <div className='pagination'>
                    <span onClick={() => selectpageHandler( page - 1)}>◀️</span>
                    {
                        [...Array(product.length / 10)].map((_, i) => {
                            return <span className={page == i + 1 ? "pagination_selected" : ""} onClick={() => selectpageHandler( i + 1)} key={i}> {i + 1}</span>;
                        })
                    }
                    <span>1</span>
                    <span onClick={() => selectpageHandler( page + 1)}>▶️</span>
                </div>
            }
        </div>

    )
}

export default Fetch
// -------------------------------------------------------------------



// import React, { useEffect, useState } from 'react'

// function Fetch() {

//     const [product, setProduct] = useState([])

//     useEffect(() => {
//       async  function fetchproduct() {
//             let res =  await fetch('https://dummyjson.com/products')
//             let data =  await res.json();
//             console.log(setProduct(data.products))
//         }
//         fetchproduct()

//     }, [])
//     return (
//         <div>
//             {
//                 product.map((prod) => (
//                     <span key={prod.id}>
//                         <img src={prod.thumbnail} alt={prod.title} />
//                         <p>{prod.title}</p>
//                     </span>
//                 ))
//             }
//         </div>
//     )
// }

// export default Fetch

// -------------------------------------------------------------

// import React, { useEffect, useState } from 'react'

// function Fetch() {

//     const [product, setProduct] = useState([])
//     useEffect(() => {
//         function fetchproduct() {
//             fetch('https://dummyjson.com/products')
//                 .then(res => res.json())
//                 .then(data => console.log(setProduct(data.products)))
//                 .catch(err => console.log(err.message))
//         }
//         fetchproduct()
//     }, [])
//     return (
//         <div>
//             {
//                 product.map((prod) => (
//                     <span>
//                         <img src={prod.thumbnail} alt={prod.title} />
//                         <p>{prod.title}</p>
//                     </span>
//                 ))
//             }
//         </div>
//     )
// }

// export default Fetch






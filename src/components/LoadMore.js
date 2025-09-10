import { useState, useEffect } from 'react';
export default function LoadMore() {
    const [loading, setLoading] = useState(false);
    const [products, setProducts] = useState([]);
    const [count, setCount] = useState(0);
  function loadMoreData() {
        setCount(count + 1);
    }
    async function fetchProducts() {
        try {
            setLoading(true);
            const response = await fetch(`https://dummyjson.com/products?limit=20&skip=${count === 0 ? 0 : count * 20}`);
            const result = await response.json();
            console.log(result);
            if (result && result.products && result.products.length) {
                setProducts((prevData)=>[...prevData, ...result.products]);
                setLoading(false);
            }

        }
        catch (e) {
            setLoading(false);
        }

    }
    useEffect(() => {
        fetchProducts();
    }
        , [])
    if (loading) {
        return<div>Loading data !! please wait</div>
    }
   
    return (
        <div className="load-more-container">
           
            <div className="product-container">
                {products && products.length ? products.map(item => (
                    <div key={item.id} className="product">
                        <img src={item.thumbnail} />
                        <p>{item.title}</p>
                        </div>
                    
                )) : null}
               
        </div>
<div className="button-wrapper">
  <button className="load-more-button" onClick={()=>loadMoreData()}>Load More</button>
</div>
    </div>);
}
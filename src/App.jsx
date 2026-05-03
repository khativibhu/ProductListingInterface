import {useEffect, useState} from "react";


function App() {
  const [products, setProducts] = useState([]);   //defined a variable named users, of type Array(Object) having default value []

  
  useEffect(()=>{
    
    async function loadData()   //make a function 
    {

const url = 'https://api.freeapi.app/api/v1/public/randomproducts?page=1&limit=10&inc=category%252Cprice%252Cthumbnail%252Cimages%252Ctitle%252Cid&query=mens-watches';
const options = {method: 'GET', headers: {accept: 'application/json'}};

try {
  const response = await fetch(url, options);
  const data = await response.json();
  console.log(data);
  setProducts(data.data.data);
} catch (error) {
  console.error(error);
}

    }

    loadData();  //call that function immediately

  }, []);


  return (
    <>
      <div>
        <section class="grid"> 

        {
          products.map((product)=>{    //added key to avoid warning
            return (<article key= {product.id} class = "card">    
              <img src= {product.images[0]} />
              <p> {product.title} </p>
            </article> );
          })
        }

        </section>
      </div>
    </>
  )
}

export default App;

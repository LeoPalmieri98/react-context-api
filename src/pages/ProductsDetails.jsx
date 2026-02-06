import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from 'axios'


function ProductsDetails() {
    const { id } = useParams();
    const [storeid, setStoreid] = useState([]);
    function mounted() {
        const fakeStore = `https://fakestoreapi.com/products/${id}`;

        axios.get(fakeStore).then((product) => {
            setStoreid(product.data);
            console.log(product.data);


        }).catch(error => {
            console.log("Ops,abbiamo un problema:", error.message);
        })
    }
    useEffect(mounted, []);



    return <div className="text-white mt-5 d-flex flex-column d-flex">
        <h1 className="text-success mt-5">{storeid.category}</h1>
        <h3 className="text-white mt-5">{storeid.title}</h3>
        <img className="mt-5 card-details" src={storeid.image} alt="image.id" />
        <p className="mt-5">{storeid.description}</p>
    </div>
}

export default ProductsDetails;
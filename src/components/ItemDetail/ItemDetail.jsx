import "./ItemDetail.css";

import { useParams } from "react-router";
import { useEffect, useState } from "react";
import { getProductById } from "../../services/mockAPI";

function ItemDetail() {
    const { idProduct } = useParams();
    const [isLoading, setIsLoading] = useState(true);
    const [product, setProduct] = useState(null);

    useEffect(() => {
        setIsLoading(true);
        getProductById(idProduct).then(
            res => {
                console.log(res);
                setProduct(res);
            }
        ).catch((error) => {
            console.log("Error al cargar los datos", error);
        }).finally(() => {
            setIsLoading(false);
        });

        console.log("ID del producto:", idProduct);
    }, [idProduct]);

    if (isLoading) {
        return (
            <div className="d-flex justify-content-center align-items-center h-100 bg-dark text-light flex-column fs-5">
                <div className="spinner-border text-primary mb-3" role="status">
                    <span className="visually-hidden">Cargando...</span>
                </div>
                <p>Cargando detalles del producto...</p>
            </div>
        );
    } else if (!product) {
        return (
            <div className="d-flex justify-content-center align-items-center h-100 bg-dark text-danger fs-5">
                <p>Lo sentimos, no se encontró el producto. 😥</p>
            </div>
        );
    }

    return (
        <section className="item-detail-container">
            <h2>Detalles del Producto</h2>
            <p>Aquí encontrarás información detallada sobre el producto seleccionado.</p>
            <div className="card">
                {product.is_weekly && (
                    <div className="badge bg-warning text-dark d-block fs-6">
                        Artículo Destacado de la Semana
                    </div>
                )}
                <img src={product.image} className="card-img" alt={product.name} />
                <div className="card-body">
                    <h5 className="card-title">{product.name}</h5>
                    <p className="card-text">{product.description}</p>
                    <p className="card-text">Precio: <strong>S/ {product.price}</strong></p>

                    <button className="btn btn-primary">Agregar al Carrito</button>
                </div>
            </div>

        </section>
    );
}

export default ItemDetail;
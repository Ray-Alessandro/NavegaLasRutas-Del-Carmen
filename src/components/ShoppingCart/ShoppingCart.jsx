import "./ShoppingCart.css";

function ShoppingCart() {
    return (
        <div className="d-flex justify-content-center align-items-center h-100 bg-dark flex-column">
            <p className="text-danger fs-2" >Lo sentimos, esta sección está en construcción</p>
            <p className="text-light fs-5 mb-" >Por favor, vuelve más tarde. 😥</p>
            <div className="spinner-border text-secondary fs-3" role="status">
                <span className="visually-hidden">Cargando...</span>
            </div>
        </div>
    );
}

export default ShoppingCart;
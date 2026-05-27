import Navbar from "../../components/Navbar";

function ProductDetails() {
  return (
    <div>

      <Navbar />

      <h1>Product Details</h1>

      <img
        src="https://via.placeholder.com/250"
        alt="product"
      />

      <h2>Laptop</h2>

      <p>Price: ₹50000</p>

      <p>High quality product description.</p>

      <button>Add to Cart</button>

    </div>
  );
}

export default ProductDetails;
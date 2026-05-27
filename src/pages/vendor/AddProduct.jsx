function AddProduct() {
  return (
    <div>

      <h1>Add Product</h1>

      <form>

        <input type="text" placeholder="Product Name" />

        <br /><br />

        <input type="number" placeholder="Price" />

        <br /><br />

        <input type="text" placeholder="Image URL" />

        <br /><br />

        <button>Add Product</button>

      </form>

    </div>
  );
}

export default AddProduct;
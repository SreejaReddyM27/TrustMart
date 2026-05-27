function ManageProducts() {
  return (
    <div>

      <h1>Manage Products</h1>

      <table border="1" cellPadding="10">

        <thead>
          <tr>
            <th>Product</th>
            <th>Price</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>Laptop</td>
            <td>₹50000</td>
            <td>
              <button>Edit</button>
              <button>Delete</button>
            </td>
          </tr>
        </tbody>

      </table>

    </div>
  );
}

export default ManageProducts;
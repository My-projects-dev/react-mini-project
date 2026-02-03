import Product from "./Product";

function Products() {
  return (
    <section className="product_section">
      <h2>Discover Products</h2>
      <p>Browse our curated collection</p>
      <div className="products">
        <Product />
        <Product />
        <Product />
        <Product />
        <Product />
        <Product />
      </div>
    </section>
  );
}

export default Products;

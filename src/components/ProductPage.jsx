import React, { useState, useMemo } from "react";
import "./ProductPage.css";
import FilterSidebar from "./FilterSidebar";
import ProductCard from "./ProductCard";
import { ProductData } from "./ProductData";
import { FiArrowUp } from "react-icons/fi";

const PRODUCTS_PER_PAGE = 3;

const ProductPage = () => {

  /* STATES */

  const [search, setSearch] = useState("");

  const [sortOrder, setSortOrder] = useState("none");

  const [currentPage, setCurrentPage] = useState(1);

  const [priceFilter, setPriceFilter] = useState("all");

  const [selectedCategory, setSelectedCategory] = useState("all");


  /* FILTER + SEARCH + SORT */

  const filteredProducts = useMemo(() => {

    let result = [...ProductData];

    /* SEARCH */
    if (search !== "") {
      result = result.filter(p =>
        p.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    /* CATEGORY */
    if (selectedCategory !== "all") {
      result = result.filter(p =>
        p.category === selectedCategory
      );
    }

    /* PRICE */
    if (priceFilter === "under500") {
      result = result.filter(p => p.price < 500);
    }

    if (priceFilter === "over500") {
      result = result.filter(p => p.price >= 500);
    }

    /* SORT */
    if (sortOrder === "lowToHigh") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sortOrder === "highToLow") {
      result.sort((a, b) => b.price - a.price);
    }

    return result;

  }, [search, sortOrder, priceFilter, selectedCategory]);


  /* PAGINATION */

  const totalPages = Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE);

  const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;

  const currentProducts = filteredProducts.slice(
    startIndex,
    startIndex + PRODUCTS_PER_PAGE
  );


  /* FUNCTIONS */

  const nextPage = () => {
    if (currentPage < totalPages)
      setCurrentPage(currentPage + 1);
  };

  const prevPage = () => {
    if (currentPage > 1)
      setCurrentPage(currentPage - 1);
  };

  const handleSort = () => {

    if (sortOrder === "none")
      setSortOrder("lowToHigh");

    else if (sortOrder === "lowToHigh")
      setSortOrder("highToLow");

    else
      setSortOrder("none");

  };


  return (

    <div className="page-main">

      <div className="empty-box"></div>

      <div className="page-container">

        {/* SIDEBAR */}
        <div className="sidebar-area">

          <FilterSidebar />

        </div>


        {/* PRODUCTS AREA */}
        <div className="products-area">

          {/* HEADER */}
          <div className="products-header">

            <p className="results-text">

              Showing {startIndex + 1} –
              {Math.min(startIndex + PRODUCTS_PER_PAGE, filteredProducts.length)}
              {" "}of {filteredProducts.length} results

            </p>

            <button className="sort-btn" onClick={handleSort}>
              <FiArrowUp />
              Sort by custom
            </button>

          </div>


          {/* PRODUCT LIST */}
          <div className="products-list">

            {currentProducts.map(product => (

              <ProductCard
                key={product.id}
                product={product}
              />

            ))}

          </div>


          {/* PAGINATION */}
          <div className="pagination">

            <button className="page-btn" onClick={prevPage}>
              ‹ Previous
            </button>

            {[...Array(totalPages)].map((_, i) => (

              <button
                key={i}
                className={
                  currentPage === i + 1
                    ? "page-number active"
                    : "page-number"
                }
                onClick={() => setCurrentPage(i + 1)}
              >
                {i + 1}
              </button>

            ))}

            <button className="page-btn" onClick={nextPage}>
              Next ›
            </button>

          </div>

        </div>

      </div>

    </div>

  );

};

export default ProductPage;

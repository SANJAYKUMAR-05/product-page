import React from "react";
import "./FilterSidebar.css";
import { FiSearch, FiSliders } from "react-icons/fi";

const FilterSidebar = ({
  setSearch,
  setPriceFilter,
  setSelectedCategory,
  setDiscountFilter,
  setAvailabilityFilter
}) => {

  return (
    <div className="filter-wrapper">

      {/* Search */}
      <div className="search-box">
        <FiSearch className="search-icon" />

        <input
          type="text"
          placeholder="Search product"
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>


      {/* Filter Card */}
      <div className="filter-card">

        {/* Header */}
        <div className="filter-header">
          <div className="filter-title">
            <FiSliders />
            <span>Filter</span>
          </div>
        </div>

        <hr />


        {/* Age */}
        <div className="filter-section">

          <div className="section-title">
            <span>Age</span>
            <span className="section-mark">-</span>
          </div>

          <label>
            <input type="checkbox" />
            0 - 3 months
          </label>

          <label>
            <input type="checkbox" />
            3 - 6 months
          </label>

          <label>
            <input type="checkbox" />
            6 - 9 months
          </label>

          <label>
            <input type="checkbox" />
            9 - 12 months
          </label>

        </div>

        <hr />


        {/* Price */}
        <div className="filter-section">

          <div className="section-title">
            <span>Price</span>
            <span className="section-mark">-</span>
          </div>

          <label>
            <input
              type="checkbox"
              onChange={() => setPriceFilter("under500")}
            />
            Under 500
          </label>

          <label>
            <input
              type="checkbox"
              onChange={() => setPriceFilter("over500")}
            />
            Over 500
          </label>

          <div className="price-range">
            ₹ 10 – ₹ 489
          </div>

          <input type="range" min="10" max="1000" />

        </div>

        <hr />


        {/* Category */}
        <div className="filter-section">

          <div className="section-title">
            <span>Product Category</span>
            <span className="section-mark">-</span>
          </div>

          <label>
            <input
              type="checkbox"
              onChange={() => setSelectedCategory("Brain Development Toy")}
            />
            Brain Development Toy
          </label>

          <label>
            <input
              type="checkbox"
              onChange={() => setSelectedCategory("Car")}
            />
            Car
          </label>

          <label>
            <input
              type="checkbox"
              onChange={() => setSelectedCategory("Educational Toy")}
            />
            Educational Toy
          </label>

          <label>
            <input
              type="checkbox"
              onChange={() => setSelectedCategory("Wooden Toys")}
            />
            Wooden Toys
          </label>

        </div>

        <hr />


        {/* Discount */}
        <div className="filter-section">

          <div className="section-title">
            <span>Discount</span>
            <span className="section-mark">-</span>
          </div>

          <label>
            <input
              type="checkbox"
              onChange={() => setDiscountFilter(10)}
            />
            10% or more
          </label>

          <label>
            <input
              type="checkbox"
              onChange={() => setDiscountFilter(30)}
            />
            30% or more
          </label>

        </div>

        <hr />


        {/* Availability */}
        <div className="filter-section">

          <div className="section-title">
            <span>Availability</span>
            <span className="section-mark">-</span>
          </div>

          <label>
            <input
              type="checkbox"
              onChange={() => setAvailabilityFilter(true)}
            />
            In-Stock
          </label>

        </div>

      </div>

    </div>
  );
};

export default FilterSidebar;

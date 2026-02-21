import React from 'react';
import './ProductCard.css';
import { FaHeart, FaStar, FaTruck } from 'react-icons/fa';
import { ProductData } from './ProductData';

const ProductCard = ({ product }) => {
    return (
        <div className="product-card">

            {/* Image Section */}
            <div className="image-container">
                <img src=''></img>
                <button className="wishlist-btn">
                    <FaHeart className="heart-icon" />
                </button>
            </div>

            {/* Info Section */}
            <div className="product-info">
                <h3 className="product-title">{product.title}</h3>

                {/* Rating */}
                <div className="rating-row">
                    <div className="stars">
                        {[...Array(5)].map((_, i) => (
                            <FaStar
                                key={i}
                                className="star-icon"
                                color={i < product.rating ? "#EE751B" : "#939393"}
                            />
                        ))}
                    </div>
                    <span className="review-count">
                        ( {product.reviews} Review )
                    </span>
                </div>

                {/* Price */}
                <div className="price-row">
                    <span className="current-price">₹{product.price}</span>
                    <span className="original-price">₹{product.originalPrice}</span>
                    <span className="discount-badge">
                        -{product.discount}%
                    </span>
                </div>

                {/* Delivery */}
                <div className="delivery-row">
                    <FaTruck className="truck-icon" />
                    <span>
                        Estimated delivery : {product.deliveryTime}
                    </span>
                </div>

                <button className="add-to-cart-btn">
                    Add to Cart
                </button>
            </div>
        </div>
    );
};

export default ProductCard;
import React, { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar as fullStar, faStarHalfAlt } from '@fortawesome/free-solid-svg-icons';
import { faCartShopping } from '@fortawesome/free-solid-svg-icons';



const Shop = () => {

    const products = [
        {
            id: 1,
            brand: "Saree mall",
            name: "Floral Poly Georgette Saree",
            img: "assets/images/ethinics35.jpg", // replace with real img
            price: 1599,
            oldPrice: 7999,
            discount: "80% OFF",
            rating: null,
            reviews: null,
            isAd: true,
        },
        {
            id: 2,
            brand: "",
            name: "Printed Kurta",
            img: "assets/images/ethinics34.jpg",
            price: 699,
            oldPrice: 2959,
            discount: "75% OFF",
            rating: null,
            reviews: null,
            isAd: false,
        },
        {
            id: 3,
            brand: "KALINI",
            name: "Printed Georgette Kurta",
            img: "assets/images/ethinics33.jpg",
            price: 531,
            oldPrice: 2796,
            discount: "81% OFF",
            rating: 4.3,
            reviews: 381,
            isAd: false,
        },
        {
            id: 4,
            brand: "SINGNI",
            name: "Floral Embroidered Kurta Sets",
            img: "assets/images/ethinics32.jpg",
            price: 1169,
            oldPrice: 6499,
            discount: "82% OFF",
            rating: 3.7,
            reviews: 38,
            isAd: true,
        },
      
         {
            id: 1,
            brand: "Saree mall",
            name: "Floral Poly Georgette Saree",
            img: "assets/images/ethinics37.jpg", // replace with real img
            price: 1599,
            oldPrice: 7999,
            discount: "80% OFF",
            rating: null,
            reviews: null,
            isAd: true,
        },
         {
            id: 1,
            brand: "Saree mall",
            name: "Floral Poly Georgette Saree",
            img: "assets/images/ethinics38.jpg", // replace with real img
            price: 1599,
            oldPrice: 7999,
            discount: "80% OFF",
            rating: null,
            reviews: null,
            isAd: true,
        },


         {
            id: 1,
            brand: "Saree mall",
            name: "Floral Poly Georgette Saree",
            img: "assets/images/ethinics39.jpg", // replace with real img
            price: 1599,
            oldPrice: 7999,
            discount: "80% OFF",
            rating: null,
            reviews: null,
            isAd: true,
        },
         {
            id: 1,
            brand: "Saree mall",
            name: "Floral Poly Georgette Saree",
            img: "assets/images/ethinics40.jpg", // replace with real img
            price: 1599,
            oldPrice: 7999,
            discount: "80% OFF",
            rating: null,
            reviews: null,
            isAd: true,
        },
         {
            id: 1,
            brand: "Saree mall",
            name: "Floral Poly Georgette Saree",
            img: "assets/images/ethinics41.jpg", // replace with real img
            price: 1599,
            oldPrice: 7999,
            discount: "80% OFF",
            rating: null,
            reviews: null,
            isAd: true,
        },
         {
            id: 1,
            brand: "Saree mall",
            name: "Floral Poly Georgette Saree",
            img: "assets/images/ethinics42.jpg", // replace with real img
            price: 1599,
            oldPrice: 7999,
            discount: "80% OFF",
            rating: null,
            reviews: null,
            isAd: true,
        },
         {
            id: 1,
            brand: "Saree mall",
            name: "Floral Poly Georgette Saree",
            img: "assets/images/ethinics43.jpg", // replace with real img
            price: 1599,
            oldPrice: 7999,
            discount: "80% OFF",
            rating: null,
            reviews: null,
            isAd: true,
        },
         {
            id: 1,
            brand: "Saree mall",
            name: "Floral Poly Georgette Saree",
            img: "assets/images/ethinics35.jpg", // replace with real img
            price: 1599,
            oldPrice: 7999,
            discount: "80% OFF",
            rating: null,
            reviews: null,
            isAd: true,
        },
        
           {
            id: 1,
            brand: "Saree mall",
            name: "Floral Poly Georgette Saree",
            img: "assets/images/ethinics35.jpg", // replace with real img
            price: 1599,
            oldPrice: 7999,
            discount: "80% OFF",
            rating: null,
            reviews: null,
            isAd: true,
        },
           {
            id: 1,
            brand: "Saree mall",
            name: "Floral Poly Georgette Saree",
            img: "assets/images/ethinics35.jpg", // replace with real img
            price: 1599,
            oldPrice: 7999,
            discount: "80% OFF",
            rating: null,
            reviews: null,
            isAd: true,
        },
           {
            id: 1,
            brand: "Saree mall",
            name: "Floral Poly Georgette Saree",
            img: "assets/images/ethinics35.jpg", // replace with real img
            price: 1599,
            oldPrice: 7999,
            discount: "80% OFF",
            rating: null,
            reviews: null,
            isAd: true,
        },
           {
            id: 1,
            brand: "Saree mall",
            name: "Floral Poly Georgette Saree",
            img: "assets/images/ethinics50.png", // replace with real img
            price: 1599,
            oldPrice: 7999,
            discount: "80% OFF",
            rating: null,
            reviews: null,
            isAd: true,
        },
        




    ];

    const colors = ['#000000', '#0057D9', '#A52A2A', '#FFD2A6', '#808080', '#7AC47F'];
    const num = ['3XL', '4XL', '5XL', 'L', 'M', 'S', 'XL', 'XXL']
    const fabrc = ['Cotton', 'Denim', 'Muslin', 'Stretch ', 'Velvet']

    const [hovered, setHovered] = useState(null);


    return (
        <>
             <section className="about-header">
      <div className="about-header-container">
        <p className="breadcrumb">Home / About Us</p>
        <h1 className="page-title">Shop</h1>
      </div>
    </section>


            <div className='container-fluid mt-5'>
                <div className='row'>
                    <div className='col-lg-3 '>
                        <div className='custom-shop-sidebar'>
                            <div>
                                <div className='custom-shop-catge'>
                                    <p>Shop By Categories</p>
                                </div>
                                <span></span>
                            </div>
                            <div className='custom-bord'></div>
                            <div className='custom-chec-inpu'>
                                <div className='checkbox-item'>
                                    <input type="checkbox"></input>
                                    <label className='ms-2  custom-text-inpt'>Our Store&nbsp;(20)</label>
                                </div>
                                <div className='checkbox-item'>
                                    <input type="checkbox"></input>
                                    <label className='ms-2  custom-text-inpt'> Accessories&nbsp;(12)</label>
                                </div>
                                <div className='checkbox-item'>
                                    <input type="checkbox"></input>
                                    <label className='ms-2  custom-text-inpt'>Fashion & Style&nbsp;(13)</label>
                                </div>
                                <div className='checkbox-item'>
                                    <input type="checkbox"></input>
                                    <label className='ms-2  custom-text-inpt'>Infants&nbsp;(10)</label>
                                </div>
                                <div className='checkbox-item'>
                                    <input type="checkbox"></input>
                                    <label className='ms-2  custom-text-inpt'>Sports Wear&nbsp;(10)</label>
                                </div>
                                <div className='checkbox-item'>
                                    <input type="checkbox"></input>
                                    <label className='ms-2  custom-text-inpt'>Travelling&nbsp;(20)</label>
                                </div>
                                <div className='checkbox-item'>
                                    <input type="checkbox"></input>
                                    <label className='ms-2  custom-text-inpt'>Watches&nbsp;(20)</label>
                                </div>
                                <div className='checkbox-item'>
                                    <input type="checkbox"></input>
                                    <label className='ms-2  custom-text-inpt'>Western Wear&nbsp;(20)</label>
                                </div>
                            </div>
                        </div>

                        <div className='custom-shop-sidebar mt-4'>
                            <div>
                                <div className='custom-shop-catge'>
                                    <p>Brands</p>
                                </div>
                                <span></span>
                            </div>
                            <div className='custom-bord'></div>
                            <div className='custom-chec-inpu'>
                                <div className='checkbox-item'>
                                    <input type="checkbox"></input>
                                    <label className='ms-2  custom-text-inpt'>Creative&nbsp;(20)</label>
                                </div>
                                <div className='checkbox-item'>
                                    <input type="checkbox"></input>
                                    <label className='ms-2  custom-text-inpt'> Design&nbsp;(12)</label>
                                </div>
                                <div className='checkbox-item'>
                                    <input type="checkbox"></input>
                                    <label className='ms-2  custom-text-inpt'>Gallery&nbsp;(13)</label>
                                </div>
                                <div className='checkbox-item'>
                                    <input type="checkbox"></input>
                                    <label className='ms-2  custom-text-inpt'>Golden&nbsp;(10)</label>
                                </div>
                                <div className='checkbox-item'>
                                    <input type="checkbox"></input>
                                    <label className='ms-2  custom-text-inpt'>Highlight&nbsp;(10)</label>
                                </div>
                                <div className='checkbox-item'>
                                    <input type="checkbox"></input>
                                    <label className='ms-2  custom-text-inpt'>Modern&nbsp;(20)</label>
                                </div>
                                <div className='checkbox-item'>
                                    <input type="checkbox"></input>
                                    <label className='ms-2  custom-text-inpt'>Nature&nbsp;(20)</label>
                                </div>
                                <div className='checkbox-item'>
                                    <input type="checkbox"></input>
                                    <label className='ms-2  custom-text-inpt'>Sparker&nbsp;(20)</label>
                                </div>
                            </div>
                        </div>

                        <div className='custom-shop-sidebar mt-4'>
                            <div>
                                <div className='custom-shop-catge'>
                                    <p>Highlight</p>
                                </div>
                                <span></span>
                            </div>
                            <div className='custom-bord'></div>
                            <div className='custom-chec-inpu'>
                                <div className='checkbox-item'>
                                    <input type="checkbox"></input>
                                    <label className='ms-2  custom-text-inpt'>All Products</label>
                                </div>
                                <div className='checkbox-item'>
                                    <input type="checkbox"></input>
                                    <label className='ms-2  custom-text-inpt'> Best Seller</label>
                                </div>
                                <div className='checkbox-item'>
                                    <input type="checkbox"></input>
                                    <label className='ms-2  custom-text-inpt'>New Arrivals</label>
                                </div>
                                <div className='checkbox-item'>
                                    <input type="checkbox"></input>
                                    <label className='ms-2  custom-text-inpt'>Sale</label>
                                </div>
                                <div className='checkbox-item'>
                                    <input type="checkbox"></input>
                                    <label className='ms-2  custom-text-inpt'>Hot Items</label>
                                </div>
                            </div>
                        </div>


                        <div className='custom-shop-sidebar mt-4'>
                            <div>
                                <div className='custom-shop-catge'>
                                    <p>Filter By Color</p>
                                </div>
                                <span></span>
                            </div>
                            <div className='custom-bord'></div>
                            <div className='custom-check-inpu'>
                                <div className="circle-container">
                                    {colors.map((color, index) => (
                                        <div
                                            key={index}
                                            className="color-circle"
                                            style={{ backgroundColor: color }}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>


                        <div className='custom-shop-sidebar mt-4'>
                            <div>
                                <div className='custom-shop-catge'>
                                    <p>Filter By Size</p>
                                </div>
                                <span></span>
                            </div>
                            <div className='custom-bord'></div>
                            <div className='custom-check-inpu'>
                                <div className="circle-container">
                                    {num.map((nu, indx) => (
                                        <div>
                                            <div
                                                key={indx}
                                                className="custom-filter-size">
                                                <p className='custom-size'>{nu}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>




                        <div className='custom-shop-sidebar mt-4'>
                            <div>
                                <div className='custom-shop-catge'>
                                    <p>Filter By Fabric</p>
                                </div>
                                <span></span>
                            </div>
                            <div className='custom-bord'></div>
                            <div className='custom-check-inpu'>
                                <div className="circle-container">
                                    {fabrc.map((nu, indx) => (
                                        <div>
                                            <div
                                                key={indx}
                                                className="custom-filter-fabrc">
                                                <p className='custom-size'>{nu}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>


                        <div className='custom-shop-sidebar mt-5'>
                            <div>
                                <div className='custom-shop-catge'>
                                    <p>Price Filter</p>
                                </div>
                                <span></span>
                            </div>
                            <div className='custom-bord'></div>
                            <div className='custom-chec-inpu'>
                                <div className='checkbox-item'>
                                    <input type="checkbox"></input>
                                    <label className='ms-2  custom-text-inpt'>All</label>
                                </div>
                                <div className='checkbox-item'>
                                    <input type="checkbox"></input>
                                    <label className='ms-2  custom-text-inpt'> 0-100</label>
                                </div>
                                <div className='checkbox-item'>
                                    <input type="checkbox"></input>
                                    <label className='ms-2  custom-text-inpt'>100-200</label>
                                </div>
                                <div className='checkbox-item'>
                                    <input type="checkbox"></input>
                                    <label className='ms-2  custom-text-inpt'>200-300</label>
                                </div>
                                <div className='checkbox-item'>
                                    <input type="checkbox"></input>
                                    <label className='ms-2  custom-text-inpt'>300-400</label>
                                </div>
                                <div className='checkbox-item'>
                                    <input type="checkbox"></input>
                                    <label className='ms-2  custom-text-inpt'>400-500</label>
                                </div>
                            </div>
                        </div>

                    </div>


                    <div className='col-lg-9 mb-5'>

                        {/* <div className=''> */}

                            <div className="row">
                                {/* <div className="product-section-shop "> */}
                                    {products.map((item) => (
                                        <div key={item.id} className=" col-lg-3">
                                            <div className="product-img">
                                                <img src={item.img} alt={item.name} />
                                                {item.isAd && <span className="ad-badge">AD</span>}
                                                {item.rating && (
                                                    <span className="rating">
                                                        ⭐ {item.rating} | {item.reviews}
                                                    </span>
                                                )}
                                            </div>
                                            <div className="product-info">
                                                <h4 className="brand-prodt">{item.brand}</h4>
                                                <p className="name">{item.name}</p>
                                                <div className="price">
                                                    <span className="current">Rs. {item.price}</span>
                                                    <span className="old">Rs. {item.oldPrice}</span>
                                                    <span className="discount">({item.discount})</span>
                                                </div>
                                                <button className="wishlist">Add To Cart</button>
                                            </div>
                                        </div>
                                    ))}
                                {/* </div> */}
                            </div>



                        {/* </div> */}

                    </div>


                </div>
            </div>







        </>
    )
}

export default Shop
import React from "react";
import { FaSearch, FaHeart, FaUser, FaShoppingBag } from "react-icons/fa";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { SwiperSlide, Swiper } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";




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


 

 

];



const product = [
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
    id: 2,
    brand: "",
    name: "Printed Kurta",
    img: "assets/images/ethinics42.jpg",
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
    img: "assets/images/ethinics41.jpg",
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
    img: "assets/images/ethinics40.jpg",
    price: 1169,
    oldPrice: 6499,
    discount: "82% OFF",
    rating: 3.7,
    reviews: 38,
    isAd: true,
  }, 

];




const testimonials = [
  {
    id: 1,
    name: "Brenda Grosh",
    location: "New York",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    review:
      "Vestibulum sed ante. Donec sagittis euismod purus. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.",
    rating: 4,
  },
  {
    id: 2,
    name: "John McCoist",
    location: "Los Angeles",
    image: "https://randomuser.me/api/portraits/men/45.jpg",
    review:
      "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos. Ut tellus dolor, dapibus eget, elementum vel.",
    rating: 4,
  },
  {
    id: 3,
    name: "Sophia White",
    location: "Chicago",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
    review:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque ultricies nulla nec mauris porttitor, eget facilisis eros egestas.",
    rating: 5,
  },
];



const Home = () => {

    const logos = [
        { src: "assets/images/athenics13.jpg", alt: "Vogue" },
        { src: "assets/images/athenics14.jpg", alt: "Forbes" },
        { src: "assets/images/athenics15.jpg", alt: "LBB" },
        { src: "assets/images/athenics17.jpg", alt: "Indian Express" },
        { src: "assets/images/athenics18.jpg", alt: "Shark Tank" },
    ];

    return (
        <>
            {/* Top Bar */}
            {/* <div className="container-fluid">
                <div className="top-bar">
                    Free Express Shipping on orders Rs.100!
                </div>
            </div> */}

            {/* Main Navbar */}



            <Swiper
                modules={[Navigation, Pagination, Autoplay]}
                spaceBetween={20}
                slidesPerView={1}
                navigation
                pagination={{ clicakable: true }}
                autoplay={{ delay: 2000, disableOnInteraction: true }}
                loop={true}
            >
                <SwiperSlide>
                    <img src="assets/images/athenics1.jpg" className="cstm-hero-img"></img>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="position-relative">

                        <img src="assets/images/athenics.jpg" className="cstm-hero-img"></img>
                        <div className="cstm-bg-text-hero">
                            <img src="assets/images/athenics12.png" className="img-fluid"></img>
                            <p className="cstm-text-img-hero mt-3">Special Ethinics Wear</p>
                        </div>
                    </div>
                </SwiperSlide>
            </Swiper>


            <div className="cstm-catg-sec">
                <div className="container p-5 ">
                    <div className="row">
                        <div className="col-lg-3">
                            <img src="assets/images/athenics7.jpg" className="img-fluid"></img>
                            <p className="cstm-catg-text">SUITS</p>
                        </div>
                        <div className="col-lg-3">
                            <img src="assets/images/athenics8.jpg" className="img-fluid"></img>
                            <p className="cstm-catg-text">KURTA</p>
                        </div>
                        <div className="col-lg-3">
                            <img src="assets/images/athenics9.jpg" className="img-fluid"></img>
                            <p className="cstm-catg-text">DRESSES</p>
                        </div>
                        <div className="col-lg-3">
                            <img src="assets/images/athenics10.jpg" className="img-fluid"></img>
                            <p className="cstm-catg-text">DRESSES</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="featured-container ">
                <h2 className="featured-title">FEATURED IN</h2>
                <div className="marquee">
                    <div className="marquee-content">
                        {logos.concat(logos).map((logo, index) => ( // duplicate logos for infinite loop
                            <div key={index} className="logo-box">
                                <img src={logo.src} alt={logo.alt} />
                            </div>
                        ))}
                    </div>
                </div>
            </div>




            {/* <div className="container">
                <div className="row">
                    <div className="col-lg-4">
                    </div>

                    <div className="col-lg-8">
                        <div className="custom-video-cont">

                            <video muted autoPlay loop>
                                <source src="assets/images/video1.mp4" className="cstm-video-sec"></source>
                            </video>
                            <iframe src="assets/images/video1.mp4" className="cstm-video-sec" frameborder="0" muted autoPlay loop></iframe>
                        </div>
                    </div>
                </div>
            </div> */}

            <div className="cstm-sec-one p-5">
                <p  className="cstm-sec-trend"> TRENDING</p>
            </div>

       <div  className="container-fluid  cstm-sec-two">
        <div className="row">
            <div  className="col-lg-4">
                <img src="assets/images/athenics23.jpg" className="img-fluid"></img>
                <p className="cstm-trend-text">Kurti</p>
            </div>

              <div  className="col-lg-4">
                <img src="assets/images/athenics20.jpg" className="img-fluid"></img>
                <p className="cstm-trend-text">Dress</p>
            </div>

              <div  className="col-lg-4">
                <img src="assets/images/athenics21.jpg" className="img-fluid"></img>
                <p className="cstm-trend-text">Suits</p>
            </div>

        </div>

       </div>
     
     <div  className="container-fluid">
       <div>
            <img src="assets/images/athenics24.jpg"  className="cstm-img-sec-two"></img>
       </div>
     </div>

       <div  className="container-fluid">
       <div>
            <img src="assets/images/athenics3.jpg"  className="img-fluid"></img>
       </div>
     </div>

      <div  className="container-fluid">
       <div>
            <img src="assets/images/ethinics30.png"  className="img-fluid"></img>
       </div>
     </div>



       <div  className="container-fluid">
       <div>
            <img src="assets/images/ethinics31.jpg"  className="img-fluid"></img>
       </div>
     </div>




     <div>
        <p className="cstm-prd-sec">PRODUCTS</p>
     </div>

    <div  className="cstm-prdt-to">
<div  className="container  ">
    <div  className="row">
      <div className="product-section ">
      {products.map((item) => (
        <div key={item.id} className="product-card col-lg-3">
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
    </div>
    </div>
    </div>
    </div>

 <div className="cstm-prdt-to">
    <div  className="container">
    <div  className="row">
      <div className="product-section ">
      {product.map((item) => (
        <div key={item.id} className="product-card col-lg-3">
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
            <h4 className="brand">{item.brand}</h4>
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
    </div>
    </div>
    </div>
    </div>



 <div className="cstm-prdt-three">
<div  className="container p-5">
    <div  className="row">
        <div  className="col-lg-4">
          <img src="assets/images/ethinics44.jpg" className="img-fluid"></img>
          <p className="cstm-prdt-text-sec">Anarkali Sets</p>
        </div>

         <div  className="col-lg-4">
          <img src="assets/images/ethinics45.jpg" className="img-fluid"></img>
          <p className="cstm-prdt-text-sec">Co-Ords</p>
        </div>

         <div  className="col-lg-4">
          <img src="assets/images/ethinics47.jpg" className="img-fluid"></img>
           <p className="cstm-prdt-text-sec">Lehengas</p>
        </div>

    </div>

</div>
</div>


 {/* <div className="cstm-img-bg">
    <img src="assets/images/ethinics48.png" className="img-fluid "></img>
 </div> */}

 <div className="testimonial-container">
    <div className=" container-fluid d-flex justify-content-around align-items-center">
     <div className="cstm-img-bg">
    <img src="assets/images/ethinics48.png" className="img-fluid "></img>
 </div>
   
      <h2 className="testimonial-title">WHAT OUR CUSTOMERS SAY</h2>


       <div className="cstm-img-bg">
    <img src="assets/images/ethinics49.png" className="img-fluid "></img>
 </div>

 </div>

      <Swiper
        modules={[Navigation,Autoplay

        ]}
        navigation
        autoplay={{delay:2000, disableOnInteraction:true}}
        loop={true}
        spaceBetween={40}
        slidesPerView={1}
        breakpoints={{
          768: { slidesPerView: 2 }, // 2 cards on tablets
          1024: { slidesPerView: 2 }, // 2 cards on desktop
        }}
      >
        {testimonials.map((item) => (
          <SwiperSlide key={item.id}>
            <div className="testimonial-card">
              <div className="testimonial-img">
                <img src={item.image} alt={item.name} />
              </div>
              <p className="testimonial-text">“ {item.review} ”</p>
              <h4 className="testimonial-name">
                {item.name}, <span>{item.location}</span>
              </h4>
              <div className="testimonial-rating">
                {Array.from({ length: 5 }, (_, i) => (
                  <span key={i} className={i < item.rating ? "star filled" : "star"}>
                    ★
                  </span>
                ))}
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>



        </>
    );
};

export default Home;

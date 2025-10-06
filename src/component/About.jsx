import React from 'react'

const images = [
    'assets/images/ethinics35.jpg',
    'assets/images/ethinics37.jpg',
    'assets/images/ethinics38.jpg',
    'assets/images/ethinics39.jpg',
    'assets/images/ethinics40.jpg',
    'assets/images/ethinics41.jpg',

];


const About = () => {


    return (
        <>

            <section className="about-header">
                <div className="about-header-container">
                    <p className="breadcrumb">Home / About Us</p>
                    <h1 className="page-title">About Us</h1>
                </div>
            </section>


       
            <div className='container pt-5  pb-5'>
                <div  className='row'>
                    <div className='col-lg-6'>
                        <img src="assets/images/ethinics51.jpg" className='img-fluid'></img>
                    </div>

                    <div  className='col-lg-6'>
                        <p>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English.

                         It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p><br></br>
                         <p>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English.

                         It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p><br></br>

                        <button type="submit"   className='cstm-about-btn'>Read More</button>
                    </div>
                </div>
            </div>
          
            <div className='container mt-5 pb-5'>
                <div  className='row'>
                    
                    <div  className='col-lg-6'>
                        <p>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English.

                         It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p><br></br>
                         <p>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English.</p><br></br>

                        <button type="submit"   className='cstm-about-btn'>Read More</button>
                    </div>


                    <div className='col-lg-6'>
                        <img src="assets/images/ethinics52.jpg" className='img-fluid'></img>
                    </div>

                </div>
            </div>



            <div className='container-fluid'>
                <section className="fashion-gallery">
                    <div className="gallery-container">
                        {images.map((src, index) => (
                            <div key={index} className="gallery-item">
                                <img src={src} alt={`Fashion ${index + 1}`} />
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </>
    )
}

export default About
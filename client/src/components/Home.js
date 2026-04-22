
import React from "react";
import "./Home.css";
import Carousel from "react-bootstrap/Carousel";

function Home() {
  return (
  <div>
    <div>
      <Carousel fade indicators={true}>
        
        <Carousel.Item>
          <div className="slide slide1">
            <div className="overlay">
              <p className="small-title">Dernière collection</p>
              <h1>Table moderne et pots colorés</h1>
              <button>Découvrir la collection</button>
            </div>
          </div>
        </Carousel.Item>

        <Carousel.Item>
          <div className="slide slide2">
            <div className="overlay">
              <p className="small-title">Nouveau produit</p>
              <h1>Produits artisanaux faits main</h1>
              <button>Découvrir la collection</button>
            </div>
          </div>
        </Carousel.Item>

      </Carousel>
    </div>

<div>
   <div className="category-section">

      <Carousel indicators={false} interval={3000}>

        {/* Slide 1 */}
        <Carousel.Item>
          <div className="cards-container">

            <div className="card-box">
              <img src="https://demo.webdigify.com/WCM05/WCM123_scented/wp-content/uploads/2024/12/categories-03.jpg" alt="" />
              <h3>Bougie d'abeille</h3>
            </div>

            <div className="card-box">
              <img src="https://demo.webdigify.com/WCM05/WCM123_scented/wp-content/uploads/2024/12/categories-01.jpg" alt="" />
              <h3>Bougie en pot</h3>
            </div>

            <div className="card-box">
              <img src="https://demo.webdigify.com/WCM05/WCM123_scented/wp-content/uploads/2024/12/categories-02.jpg" alt="" />
              <h3>Bougie flottante</h3>
            </div>

            <div className="card-box">
              <img src="https://demo.webdigify.com/WCM05/WCM123_scented/wp-content/uploads/2024/12/categories-04.jpg" alt="" />
              <h3>Bougie à plusieurs mèches</h3>
            </div>

          </div>
        </Carousel.Item>

        {/* Slide 2 */}
        <Carousel.Item>
          <div className="cards-container">

            <div className="card-box">
              <img src="https://opencart.webdigify.com/OPC04/OPC107_craftic/image/cache/catalog/demo/theme/05_02-222x222.jpg" alt="" />
              <h3>Vase en porcelaine rose</h3>
            </div>

            <div className="card-box">
              <img src="https://opencart.webdigify.com/OPC04/OPC107_craftic/image/cache/catalog/demo/theme/18_02-800x800.jpg" alt="" />
              <h3>Bougeoirs de ferme en bois</h3>
            </div>

            <div className="card-box">
              <img src="https://opencart.webdigify.com/OPC04/OPC107_craftic/image/cache/catalog/demo/theme/10_-04-222x222.jpg" alt="" />
              <h3>Pots de fleurs en ciment</h3>
            </div>

            <div className="card-box">
              <img src="https://opencart.webdigify.com/OPC04/OPC107_craftic/image/cache/catalog/demo/theme/15_02-222x222.jpg" alt="" />
              <h3>Vase en céramique blanche</h3>
            </div>

          </div>
        </Carousel.Item>

      </Carousel>

    </div>

</div>
</div>  
  );
}

export default Home;
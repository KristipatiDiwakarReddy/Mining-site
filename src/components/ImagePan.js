import React from "react";
import "../css/ImagePan.css";
import img1 from "../images/pan.jpg";

const repeatedImages = Array.from({ length: 10 }).fill(img1);

const ImagePan = () => {
  return (
    <section className="pan-section" aria-label="Mining, geology, laboratory, and office operations">
      <div className="pan-container">
        <div className="image-strip">
          {repeatedImages.map((img, index) => (
            <img key={index} src={img} alt={`GEMS operations panorama ${index + 1}`} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImagePan;

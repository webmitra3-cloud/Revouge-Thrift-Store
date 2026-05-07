import React from 'react';

const ProductGallery = ({ images }) => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
    {images?.length ? (
      images.map((image) => (
        <img key={image.publicId || image.url} src={image.url} alt="Product" className="rounded-2xl w-full h-40 object-cover" />
      ))
    ) : (
      <div className="col-span-3 bg-slate-100 h-40 rounded-2xl"></div>
    )}
  </div>
);

export default ProductGallery;

import { useState } from "react";
import canvas1 from "./assets/image-product-1.jpg";
import canvas1shadow from "./assets/image-product-1-thumbnail.jpg";
import canvas2shadow from "./assets/image-product-2-thumbnail.jpg";
import canvas3shadow from "./assets/image-product-3-thumbnail.jpg";
import canvas4shadow from "./assets/image-product-4-thumbnail.jpg";
import shopcart from "./assets/icon-cart.svg";
import avatar from "./assets/image-avatar.png";
import hamburger from "./assets/icon-menu.svg";
import closeicon from "./assets/icon-close.svg";
import canvas2 from "./assets/image-product-2.jpg";
import canvas3 from "./assets/image-product-3.jpg";
import canvas4 from "./assets/image-product-4.jpg";

function App() {
  const [count, setCount] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // the big images used for main image + lightbox
  const productImages = [canvas1, canvas2, canvas3, canvas4];

  //  the small thumbnail images used on the main page + lightbox
  const thumbnailImages = [
    canvas1shadow,
    canvas2shadow,
    canvas3shadow,
    canvas4shadow,
  ];

  const prevImage = () =>
    setCurrentImage((i) => (i === 0 ? productImages.length - 1 : i - 1));
  const nextImage = () =>
    setCurrentImage((i) => (i === productImages.length - 1 ? 0 : i + 1));

  const openLightbox = (index: number) => {
    setCurrentImage(index);
    setLightboxOpen(true);
  };

  return (
    <main className="min-h-screen relative">
      {/* NAVBAR */}
      <div className="flex items-center border-b pb-4 px-6 m-5">
        {/* LEFT SIDE: Hamburger + Logo */}
        <div className="flex items-center gap-4">
          <button
            className="block md:hidden"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <img src={hamburger} alt="menu" className="w-6 h-6" />
          </button>
          <h3 className="font-bold text-xl">Sneakers</h3>
        </div>

        {/* CENTER NAV LINKS (hidden on mobile) */}
        <nav className="hidden md:block ml-10">
          <ul className="flex gap-8">
            <li className="cursor-pointer hover:text-orange-500">
              Collections
            </li>
            <li className="cursor-pointer hover:text-orange-500">Men</li>
            <li className="cursor-pointer hover:text-orange-500">Women</li>
            <li className="cursor-pointer hover:text-orange-500">About</li>
            <li className="cursor-pointer hover:text-orange-500">Contact</li>
          </ul>
        </nav>

        {/* RIGHT SIDE: Cart + Avatar */}
        <div className="ml-auto flex gap-6 items-center">
          <div className="relative">
            <button onClick={() => setIsCartOpen(true)}>
              <img
                className="w-8 h-8 cursor-pointer"
                src={shopcart}
                alt="cart"
              />
            </button>
            {count > 0 && (
              <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-[10px] px-1.5 py-0.5 rounded-full">
                {count}
              </span>
            )}
          </div>
          <img
            className="w-12 h-12 rounded-full cursor-pointer"
            src={avatar}
            alt="avatar"
          />
        </div>
      </div>

      {/* CART POPUP */}
      {isCartOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/40 z-30"
            onClick={() => setIsCartOpen(false)}
          />
          <div className="absolute right-6 top-20 w-80 bg-white shadow-xl rounded-xl z-40">
            <div className="flex justify-between items-center p-4 border-b">
              <h2 className="font-bold">Cart</h2>
              <button
                onClick={() => setIsCartOpen(false)}
                className="text-gray-500 hover:text-black"
              >
                ✕
              </button>
            </div>
            <div className="p-6 flex justify-center items-center h-40 text-gray-500">
              {count > 0 ? (
                <p>You have {count} item(s) in your cart.</p>
              ) : (
                "Your cart is empty."
              )}
            </div>
          </div>
        </>
      )}

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex">
          <div className="bg-white w-2/3 h-full p-6">
            <button
              className="mb-8"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
            >
              <img src={closeicon} alt="close menu" className="w-6 h-6" />
            </button>
            <ul className="flex flex-col gap-6 text-lg font-bold">
              <li>Collections</li>
              <li>Men</li>
              <li>Women</li>
              <li>About</li>
              <li>Contact</li>
            </ul>
          </div>
        </div>
      )}

      {/* LIGHTBOX OVERLAY */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">
          <div className="relative flex flex-col items-center">
            {/* CLOSE X BUTTON (desktop + mobile) */}
            <button
              onClick={() => setLightboxOpen(false)}
              className="absolute top-6 right-6 text-white"
              aria-label="Close lightbox"
            >
              <img src={closeicon} alt="close lightbox" className="w-6 h-6" />
            </button>

            {/* LEFT ARROW (desktop) */}
            <button
              onClick={prevImage}
              className="absolute left-[-48px] top-1/2 -translate-y-1/2 hidden md:flex items-center justify-center bg-white rounded-full w-10 h-10 shadow"
              aria-label="Previous image"
            >
              ‹
            </button>

            {/* MAIN IMAGE */}
            <img
              src={productImages[currentImage]}
              alt={`product ${currentImage + 1}`}
              className="w-[90vw] max-w-[600px] h-auto rounded-2xl"
            />

            {/* RIGHT ARROW (desktop) */}
            <button
              onClick={nextImage}
              className="absolute right-[-48px] top-1/2 -translate-y-1/2 hidden md:flex items-center justify-center bg-white rounded-full w-10 h-10 shadow"
              aria-label="Next image"
            >
              ›
            </button>

            {/* Small arrows (mobile) */}
            <button
              onClick={prevImage}
              className="md:hidden absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 rounded-full w-10 h-10 flex items-center justify-center"
              aria-label="Previous image (mobile)"
            >
              ‹
            </button>
            <button
              onClick={nextImage}
              className="md:hidden absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 rounded-full w-10 h-10 flex items-center justify-center"
              aria-label="Next image (mobile)"
            >
              ›
            </button>

            {/* THUMBNAILS */}
            <div className="flex gap-4 mt-6">
              {thumbnailImages.map((thumb, idx) => (
                <img
                  key={idx}
                  src={thumb}
                  alt={`thumb ${idx + 1}`}
                  className={`w-20 h-20 rounded-2xl cursor-pointer border-2 ${
                    currentImage === idx
                      ? "border-orange-500"
                      : "border-transparent"
                  }`}
                  onClick={() => setCurrentImage(idx)}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MAIN CONTENT */}
      <div className="flex flex-col md:flex-row justify-center items-center md:items-start px-6 md:px-16 mt-8 md:mt-16">
        {/* LEFT: Big Image + Thumbnails */}
        <div className="flex flex-col items-center w-full md:w-1/2">
          <img
            className="w-full max-w-md rounded-2xl object-cover cursor-pointer"
            src={productImages[currentImage]}
            alt={`sneaker ${currentImage + 1}`}
            onClick={() => openLightbox(currentImage)}
          />
          <div className="flex gap-4 mt-6">
            {thumbnailImages.map((thumb, idx) => (
              <img
                key={idx}
                className={`w-20 h-20 rounded-2xl cursor-pointer border-2 ${
                  currentImage === idx
                    ? "border-orange-500"
                    : "border-transparent"
                }`}
                src={thumb}
                alt={`thumb ${idx + 1}`}
                onClick={() => setCurrentImage(idx)}
              />
            ))}
          </div>
        </div>

        {/* RIGHT: Text Section */}
        <section className="w-full md:w-1/2 max-w-lg mt-10 md:mt-0 md:ml-20 text-center md:text-left">
          <p className="text-sm tracking-widest text-orange-500 font-semibold">
            SNEAKER COMPANY
          </p>
          <h1 className="text-3xl md:text-4xl font-bold mt-2 mb-6">
            Fall Limited Edition Sneakers
          </h1>
          <p className="text-gray-600 mb-6 leading-relaxed">
            These low-profile sneakers are your perfect casual wear companion.
            Featuring a durable rubber outer sole, they'll withstand everything
            the weather can offer.
          </p>

          {/* Pricing */}
          <div className="flex items-center justify-center md:justify-start gap-4 mb-2">
            <h5 className="text-3xl font-bold">$125.00</h5>
            <span className="bg-black text-white text-sm px-2 py-1 rounded-md">
              50%
            </span>
          </div>
          <p className="line-through text-gray-400 mb-6">$250.00</p>

          {/* Quantity + Add to Cart Section */}
          <div className="flex flex-col md:flex-row gap-4 md:gap-6 items-center md:items-stretch justify-center md:justify-start">
            <div className="flex items-center justify-between bg-gray-100 rounded-lg px-4 py-3 w-full md:w-40">
              <button
                onClick={() => setCount(Math.max(count - 1, 0))}
                className="text-orange-500 font-bold text-xl"
                aria-label="Decrease quantity"
              >
                -
              </button>
              <span className="font-semibold">{count}</span>
              <button
                onClick={() => setCount(count + 1)}
                className="text-orange-500 font-bold text-xl"
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>

            <button
              onClick={() => setCount(count + 1)}
              className="flex items-center justify-center gap-2 bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 w-full md:w-auto"
            >
              <img src={shopcart} alt="cart" className="w-5 h-5" />
              Add to cart
            </button>
          </div>

          {count > 0 && (
            <p className="mt-4 text-gray-700">
              You have <span className="font-bold">{count}</span> item(s) in
              your cart.
            </p>
          )}
        </section>
      </div>
    </main>
  );
}

export default App;

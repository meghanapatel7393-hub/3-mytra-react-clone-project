import { CgProfile } from "react-icons/cg";
import { FaHeartCirclePlus } from "react-icons/fa6";
import { IoMdCart } from "react-icons/io";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const Header = () => {
  const bag = useSelector((store) => store.bag);
  const bagLength = bag.length;
  return (
    <>
      <header>
        <div className="logo_container">
          <Link to="/">
            <img
              className="myntra_home"
              src="images/myntra_logo.webp"
              alt="Myntra Home"
            />
          </Link>
        </div>
        <nav className="nav_bar">
          <a href="#">Men</a>
          <a href="#">Women</a>
          <a href="#">Kids</a>
          <a href="#">Home & Living</a>
          <a href="#">Beauty</a>
          <a href="#">
            Studio <sup>New</sup>
          </a>
        </nav>
        <div className="search_bar">
          <span className="material-symbols-outlined search_icon">search</span>
          <input
            id="search"
            className="search_input"
            placeholder="Search for products, brands and more"
          />
        </div>
        <div className="action_bar">
          <div className="action_container">
            <CgProfile />
            <span className="action_name">Profile</span>
          </div>

          <div className="action_container">
            <FaHeartCirclePlus />
            <span className="action_name">Wishlist</span>
          </div>

          <Link to="/bag" className="action_container">
            <IoMdCart />
            <span className="action_name">Bag</span>
            <span className="bag-item-count">{bagLength}</span>
          </Link>
        </div>
      </header>
    </>
  );
};

export default Header;

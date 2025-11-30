import { Link } from "react-router";


const Header = () => {
    return (
        <div >
            <button><Link to="/">Home</Link></button>
            <button><Link to="/phones">Phones</Link></button>
        </div>
    );
};

export default Header;
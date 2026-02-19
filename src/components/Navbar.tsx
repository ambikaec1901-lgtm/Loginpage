import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../MovieApp.css";

interface NavbarProps {
    onSearch?: (term: string) => void;
}

function Navbar({ onSearch }: NavbarProps) {
    const [show, handleShow] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 100) {
                handleShow(true);
            } else handleShow(false);
        };
        window.addEventListener("scroll", handleScroll);
        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/login');
    };

    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setSearchTerm(value);
        if (onSearch) {
            onSearch(value);
        }
    };

    return (
        <div className={`nav ${show && "nav__black"}`}>
            <h2
                className="nav__logo"
                style={{
                    cursor: 'pointer',
                    color: '#E50914',
                    fontWeight: 'bold',
                    fontSize: '30px',
                    margin: 0,
                    // valid flex item now
                }}
                onClick={() => navigate('/dashboard')}
            >
                MOVIEAPP
            </h2>

            <div className="nav__right" style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                <input
                    type="text"
                    placeholder="Search movies..."
                    className="nav__searchInput"
                    value={searchTerm}
                    onChange={handleSearch}
                    style={{
                        padding: '5px 10px',
                        background: 'rgba(0,0,0,0.5)',
                        border: '1px solid #fff',
                        color: 'white',
                        borderRadius: '4px',
                        outline: 'none',
                        width: '200px'
                    }}
                />
                <img
                    className="nav__avatar"
                    src="https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png"
                    alt="Log Out"
                    title="Click to Log Out"
                    onClick={handleLogout}
                    style={{ position: 'static' }}
                />
            </div>
        </div>
    );
}


export default Navbar;

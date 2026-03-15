import React from 'react';
import { Home, MapPin, Plus, Users, User } from 'lucide-react';
import './BottomNav.css';

const BottomNav = () => {
    return (
        <nav className="bottom-nav">
            <button className="nav-item active">
                <Home size={24} />
                <span>Home</span>
            </button>
            <button className="nav-item">
                <MapPin size={24} />
                <span>Map</span>
            </button>

            <div className="nav-item-fab-container">
                <button className="nav-fab">
                    <Plus size={24} color="#FFFFFF" strokeWidth={3} />
                </button>
            </div>

            <button className="nav-item">
                <Users size={24} />
                <span>Community</span>
            </button>
            <button className="nav-item">
                <User size={24} />
                <span>My Page</span>
            </button>
        </nav>
    );
};

export default BottomNav;

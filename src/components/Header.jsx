import React from 'react';
import { Search, Bell, PlusSquare } from 'lucide-react';
import './Header.css';

const Header = () => {
    return (
        <header className="app-header">
            <h1 className="logo">상소통</h1>
            <div className="header-actions">
                <button className="action-btn">
                    <Search strokeWidth={2} size={24} color="#E66A63" />
                </button>
                <button className="action-btn notification-btn">
                    <Bell strokeWidth={2} size={24} color="#E66A63" />
                    <span className="notification-dot"></span>
                </button>
                <button className="action-btn add-btn-top">
                    <PlusSquare strokeWidth={2} size={24} color="#FFFFFF" fill="#E66A63" className="plus-icon" />
                </button>
            </div>
        </header>
    );
};

export default Header;

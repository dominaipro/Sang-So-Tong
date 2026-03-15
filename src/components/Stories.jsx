import React from 'react';
import './Stories.css';

const storyData = [
    { id: 1, name: 'Neighbors', location: '', isAdd: true, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix&backgroundColor=f0d9c8' },
    { id: 2, name: 'Yonsei-ro', location: '', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jack&backgroundColor=f0d9c8' },
    { id: 3, name: 'Karan', location: '', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Karan&backgroundColor=f0d9c8' },
    { id: 4, name: 'Sohanghan', location: '', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sohanghan&backgroundColor=f0d9c8' },
    { id: 5, name: 'Seodaemun', location: '', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Old&backgroundColor=f0d9c8' },
];

const Stories = () => {
    return (
        <div className="stories-section">
            <h2 className="stories-title">Local Stories</h2>
            <div className="stories-list hide-scrollbar">
                {storyData.map((story) => (
                    <div key={story.id} className="story-item">
                        <div className={`story-avatar-container ${story.isAdd ? '' : 'has-ring'}`}>
                            <img src={story.avatar} alt={story.name} className="story-avatar" />
                            {story.isAdd && (
                                <div className="add-story-icon">
                                    <span className="plus">+</span>
                                </div>
                            )}
                        </div>
                        <span className="story-name">{story.name}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Stories;

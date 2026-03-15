import React, { useState } from 'react';
import { MessageCircle, Share2, Handshake, Download } from 'lucide-react';
import './Post.css';

const Post = ({ post }) => {
    const [showAiRoute, setShowAiRoute] = useState(false);

    const handleDownload = () => {
        const content = `========== 상소통 AI 민원 분석 결과 ==========\n\n` +
            `[민원 내용]\n${post.content}\n${post.hashtags.join(' ')}\n\n` +
            `[AI 분석 라우팅 결과]\n` +
            `배정 기관: ${post.aiResult.department}\n` +
            `현재 상태: ${post.aiResult.status}\n` +
            `상세 조치 안내: ${post.aiResult.action}\n` +
            `예상소요시간: ${post.aiResult.estimatedTime}\n` +
            `담당자 이름: ${post.aiResult.managerName}\n\n` +
            `==============================================`;

        const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `상소통_민원결과_${Date.now()}.txt`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    };

    return (
        <article className="post">
            <header className="post-header">
                <div className="post-author-info">
                    <img src={post.authorAvatar} alt={post.authorName} className="author-avatar" />
                    <div className="author-details">
                        <h3 className="author-name">{post.authorName}</h3>
                        <span className="author-location">{post.location}</span>
                    </div>
                </div>
                <span className="post-time">{post.timeAgo}</span>
            </header>

            <div className="post-image-container">
                <img src={post.imageUrl} alt="Post content" className="post-image" onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1515162816999-a0c47dc19dff?q=80&w=800&auto=format&fit=crop'; }} />
            </div>

            <div className="post-actions">
                <div className="action-group">
                    <button className="action-btn-post">
                        <Handshake size={28} color="#E66A63" />
                        <span className="action-count">{post.likes}</span>
                    </button>
                    <button className="action-btn-post">
                        <MessageCircle size={28} color="#8B817A" />
                        <span className="action-count">{post.commentsCount}</span>
                    </button>
                </div>
                <button className="action-btn-post">
                    <Share2 size={28} color="#8B817A" />
                </button>
            </div>

            <div className="post-content">
                <p className="post-text">{post.content}</p>
                <p className="post-hashtags">
                    {post.hashtags.map((tag, idx) => (
                        <span key={idx} className="hashtag">{tag} </span>
                    ))}
                </p>
            </div>

            <div className="post-ai-section">
                <div className="ai-toggle-bar">
                    <button className="view-ai-btn" onClick={() => setShowAiRoute(!showAiRoute)}>
                        민원 Go
                    </button>
                    <span className="comments-preview">{post.commentsCount} comments</span>
                </div>

                {showAiRoute && (
                    <div className="ai-result-card active">
                        <div className="ai-result-header">
                            <div className="gov-logo-placeholder">
                                <span className="gov-logo-inner"></span>
                            </div>
                            <div className="ai-result-title">
                                <strong>{post.aiResult.department}</strong>
                                <span className="ai-status badge">{post.aiResult.status}</span>
                            </div>
                            <button className="download-btn" onClick={handleDownload} title="결과 다운로드">
                                <Download size={20} />
                            </button>
                        </div>
                        <p className="ai-action-text">
                            {post.aiResult.action}<br />
                            <span style={{ display: 'inline-block', marginTop: '4px' }}>
                                예상소요시간: {post.aiResult.estimatedTime}<br />
                                담당자 이름: {post.aiResult.managerName}
                            </span>
                        </p>
                    </div>
                )}
            </div>
        </article>
    );
};

export default Post;

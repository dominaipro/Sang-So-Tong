import React from 'react';
import Post from './Post';

const mockPosts = [
    {
        id: 1,
        authorName: 'LocalHero_Seodaemun',
        authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=LocalHero&backgroundColor=f0d9c8',
        location: 'Yonsei-ro, Seoul',
        timeAgo: '3 hours ago',
        imageUrl: '/pothole_mockup.png', // We generated this image
        likes: 152,
        commentsCount: 39,
        content: '연세로 현대백화점 부근 도로에 작은 싱크홀이 생겼어요. 지나가시는 분들 주의하세요! 빠른 조치 부탁드립니다.',
        hashtags: ['#연세로', '#싱크홀', '#민원'],
        aiResult: {
            department: '서대문구청 도로과',
            status: '접수 완료',
            action: '해당 부서로 민원이 성공적으로 접수되었습니다. 담당자 배정 후 빠른 시일 내에 보수 공사가 진행될 예정입니다.',
            estimatedTime: '1~2일',
            managerName: '가수현'
        }
    }
];

const Feed = () => {
    return (
        <div className="feed" style={{ paddingBottom: '20px' }}>
            {mockPosts.map((post) => (
                <Post key={post.id} post={post} />
            ))}
        </div>
    );
};

export default Feed;

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Clock } from 'lucide-react';

interface NewsArticle {
  id: string;
  title: string;
  excerpt: string;
  imageUrl: string;
  date: string;
  readTime: string;
}

const newsArticles: NewsArticle[] = [
  {
    id: '1',
    title: '5 cách bảo quản rau củ tươi lâu trong tủ lạnh đến 2 tuần',
    excerpt: 'Bí quyết giúp rau xanh không bị dập nát, giữ trọn hương vị và hàm lượng dinh dưỡng.',
    imageUrl: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80',
    date: '25 Tháng 7, 2026',
    readTime: '4 phút đọc',
  },
  {
    id: '2',
    title: 'Bí quyết chọn hải sản tươi ngon không lo hóa chất bảo quản',
    excerpt: 'Mẹo nhận biết tôm, cá, mực tươi sống chuẩn đét từ kinh nghiệm các ngư dân lâu năm.',
    imageUrl: 'https://images.unsplash.com/photo-1534483509719-3feaee7c30da?auto=format&fit=crop&w=600&q=80',
    date: '22 Tháng 7, 2026',
    readTime: '6 phút đọc',
  },
  {
    id: '3',
    title: 'Rau hữu cơ VietGAP và những lợi ích tuyệt vời cho sức khỏe',
    excerpt: 'Tại sao gia đình hiện đại nên ưu tiên sử dụng nông sản đạt chứng nhận VietGAP?',
    imageUrl: 'https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&w=600&q=80',
    date: '18 Tháng 7, 2026',
    readTime: '5 phút đọc',
  },
];

const News: React.FC = () => {
  return (
    <section className="news-section">
      <div className="container">
        <div className="section-header">
          <div>
            <h2 className="section-title">Tin tức</h2>
            <p className="section-subtitle">Mẹo hay nội trợ và bài viết nổi bật</p>
          </div>
          <Link href="/tin-tuc" className="view-all-link">
            <span>Tất cả bài viết</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid-3">
          {newsArticles.map((article) => (
            <div key={article.id} className="news-card">
              <div className="news-img-box">
                <img src={article.imageUrl} alt={article.title} className="news-img" />
              </div>
              
              <div className="news-content">
                <div className="news-meta">
                  <span>{article.date}</span>
                  <span>•</span>
                  <span className="read-time">
                    <Clock size={12} />
                    {article.readTime}
                  </span>
                </div>

                <h3 className="news-title">{article.title}</h3>
                <p className="news-excerpt">{article.excerpt}</p>

                <Link href={`/tin-tuc/${article.id}`} className="read-more-btn">
                  <span>Đọc thêm →</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default News;

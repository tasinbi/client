import React from 'react';
import '../styles/design-system.css';
import './ModernCard.css';

const ModernCard = ({ 
  variant = 'default', 
  title, 
  subtitle, 
  content, 
  image, 
  badge, 
  author, 
  date, 
  readTime,
  onClick,
  className = ''
}) => {
  const cardClasses = `modern-card modern-card--${variant} ${className}`;

  return (
    <article className={cardClasses} onClick={onClick}>
      {/* Image Section */}
      {image && (
        <div className="modern-card__image-wrapper">
          <img 
            src={image.src} 
            alt={image.alt || title} 
            className="modern-card__image"
            loading="lazy"
          />
          {badge && (
            <span className="modern-card__badge">{badge}</span>
          )}
          <div className="modern-card__image-overlay">
            <span className="modern-card__read-more">Read Article</span>
          </div>
        </div>
      )}

      {/* Content Section */}
      <div className="modern-card__content">
        {/* Meta Information */}
        {(author || date || readTime) && (
          <div className="modern-card__meta">
            {author && (
              <div className="modern-card__author">
                {author.avatar && (
                  <img 
                    src={author.avatar} 
                    alt={author.name} 
                    className="modern-card__author-avatar"
                  />
                )}
                <span className="modern-card__author-name">{author.name}</span>
              </div>
            )}
            {(date || readTime) && (
              <div className="modern-card__info">
                {date && <time className="modern-card__date">{date}</time>}
                {date && readTime && <span className="modern-card__separator">•</span>}
                {readTime && <span className="modern-card__read-time">{readTime} min read</span>}
              </div>
            )}
          </div>
        )}

        {/* Title and Subtitle */}
        <header className="modern-card__header">
          {title && <h3 className="modern-card__title">{title}</h3>}
          {subtitle && <p className="modern-card__subtitle">{subtitle}</p>}
        </header>

        {/* Main Content */}
        {content && (
          <div className="modern-card__body">
            <p className="modern-card__text">{content}</p>
          </div>
        )}

        {/* Action Area */}
        <div className="modern-card__actions">
          <button className="modern-card__action-btn" aria-label="Read more">
            <span>Read More</span>
            <svg className="modern-card__arrow" width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    </article>
  );
};

// Example usage component
export const ModernCardExamples = () => {
  const exampleData = {
    title: "Modern Design Principles for 2024",
    subtitle: "Explore the latest trends in UI/UX design",
    content: "Discover how modern design principles can transform your user experience with cutting-edge techniques and best practices.",
    image: {
      src: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=250&fit=crop",
      alt: "Modern design workspace"
    },
    badge: "Featured",
    author: {
      name: "Sarah Johnson",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=40&h=40&fit=crop"
    },
    date: "Dec 15, 2024",
    readTime: "5"
  };

  return (
    <div className="modern-card-examples">
      <h2>Modern Card Component Examples</h2>
      
      <div className="example-grid">
        {/* Default Card */}
        <ModernCard {...exampleData} variant="default" />
        
        {/* Glass Morphism Card */}
        <ModernCard {...exampleData} variant="glass" />
        
        {/* Gradient Card */}
        <ModernCard {...exampleData} variant="gradient" />
        
        {/* Minimal Card */}
        <ModernCard 
          title={exampleData.title}
          content={exampleData.content}
          variant="minimal"
        />
      </div>
    </div>
  );
};

export default ModernCard;
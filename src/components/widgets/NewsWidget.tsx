import React from 'react';
import { useQuery } from '@tanstack/react-query';
import type { NewsResponse } from '../../types/news';
import { useContainerWidth } from '../../hooks/useContainerWidth';

const NEWS_API_URL = 'https://newsapi.org/v2/top-headlines?country=us&pageSize=5';
const API_KEY: string = import.meta.env.VITE_NEWS_API_KEY || 'demo'; 

const fetchNews = async (): Promise<NewsResponse> => {
  const url = API_KEY === 'demo' 
    ? 'https://raw.githubusercontent.com/mainawycliffe/newsapi-json/master/top-headlines.json'
    : `${NEWS_API_URL}&apiKey=${API_KEY}`;
    
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

const NewsWidget: React.FC = () => {
  const { containerRef, width } = useContainerWidth<HTMLDivElement>();
  const isLarge = width > 350;

  const { data, isLoading, isError, error } = useQuery<NewsResponse>({
    queryKey: ['news-headlines'],
    queryFn: fetchNews,
    staleTime: 1000 * 60 * 5, 
  });

  if (isLoading) return <div className="p-4 animate-pulse text-text-main opacity-50">Loading news...</div>;
  if (isError) return <div className="p-4 text-red-500">Error: {(error as Error).message}</div>;

  return (
    <div ref={containerRef} className="h-full w-full overflow-y-auto p-4 bg-bg-surface">
      <h2 className="text-lg font-bold mb-4 border-b border-border-main pb-2 text-text-main">Top Headlines</h2>
      <div className="space-y-4">
        {data?.articles.slice(0, 5).map((article, index) => (
          <div key={index} className={`flex gap-4 ${isLarge ? 'flex-row' : 'flex-col'}`}>
            {isLarge && article.urlToImage && (
              <div className="flex-shrink-0 w-24 h-24 overflow-hidden rounded-md border border-border-main">
                <img 
                  src={article.urlToImage} 
                  alt={article.title} 
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <div className="flex-1">
              <a 
                href={article.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="font-semibold text-blue-600 dark:text-blue-400 hover:underline leading-snug block"
              >
                {article.title}
              </a>
              <div className="text-xs text-text-main opacity-50 mt-1 flex items-center gap-2">
                <span>{article.source.name}</span>
                <span>•</span>
                <span>{new Date(article.publishedAt).toLocaleDateString()}</span>
              </div>
              {isLarge && article.description && (
                <p className="text-sm text-text-main opacity-70 mt-2 line-clamp-2">
                  {article.description}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewsWidget;

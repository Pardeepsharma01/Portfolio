// This file is for generating robots.txt to tell search engine crawlers which pages they can access and where the sitemap is located.

import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: 'https://pardeep-sharma-portfolio.vercel.app/sitemap.xml',
  };
}
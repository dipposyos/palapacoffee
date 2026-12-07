import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import { InnerHeader } from '../../inner-header';
import { getInsightPost, insightPosts } from '../blog-data';
import { ConversionCtas } from '../../conversion-ctas';

type InsightPageProps = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return insightPosts.map((post) => ({ slug: post.slug })); }

export async function generateMetadata({ params }: InsightPageProps): Promise<Metadata> {
  const post = getInsightPost((await params).slug); if (!post) return {};
  return { title: post.title, description: post.description, alternates: { canonical: `/insights/${post.slug}` }, openGraph: { type: 'article', title: post.title, description: post.description, url: `/insights/${post.slug}`, publishedTime: post.published, modifiedTime: post.updated, authors: [post.author ?? 'Dippos Yosafat'], images: [post.image] } };
}

export default async function InsightPage({ params }: InsightPageProps) {
  const post = getInsightPost((await params).slug); if (!post) notFound();
  const url = `https://palapacoffee.com/insights/${post.slug}`;
  const schema = { '@context': 'https://schema.org', '@graph': [{ '@type': 'Article', '@id': `${url}#article`, headline: post.title, description: post.description, image: `https://palapacoffee.com${post.image}`, datePublished: post.published, dateModified: post.updated, author: post.author ? { '@id': 'https://palapacoffee.com/#organization' } : { '@type': 'Person', name: 'Dippos Yosafat', jobTitle: 'Founder and CEO' }, publisher: { '@id': 'https://palapacoffee.com/#organization' }, mainEntityOfPage: url }, { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://palapacoffee.com/' }, { '@type': 'ListItem', position: 2, name: 'Insights', item: 'https://palapacoffee.com/insights' }, { '@type': 'ListItem', position: 3, name: post.title, item: url }] }] };
  return <main className="inner-page insight-article"><InnerHeader /><article lang={post.language}><header><div className="eyebrow"><span/> {post.category}</div><h1>{post.title}</h1><div className="article-byline">{post.author ? <span>By {post.author}</span> : <a href="/about/dippos-yosafat">By Dippos Yosafat · Founder and CEO</a>}<time dateTime={post.updated}>{post.updated === post.published ? 'Published' : 'Updated'} {post.updated}</time><span>{post.readTime}</span></div><p className="article-intro">{post.intro}</p></header><img className="article-hero-image" src={post.image} width={post.image.includes('drying') ? 1078 : 750} height={post.image.includes('drying') ? 1200 : 1000} alt={post.imageAlt} decoding="async" />{post.sections.map((section) => <section key={section.heading}><h2>{section.heading}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}{section.sources?.length ? <ul>{section.sources.map(({ label, href }) => <li key={href}><a className="underline" href={href}>{label}</a></li>)}</ul> : null}{section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}</section>)}<aside className="article-cta"><h2>Discuss your green coffee requirements.</h2><p>Share your destination, expected volume, preferred process, quality target, and timeline.</p><a className="text-link light" href="/request-quote">Request current options <ArrowUpRight size={16}/></a></aside></article><nav className="resource-links" aria-label="Related coffee buyer pages"><strong>Continue your research</strong><a href="/green-coffee">Indonesian green coffee</a><a href="/origins/bandung-highlands">Bandung Highlands origin</a><a href="/export-process">FOB export process</a><a href="/insights">All buyer insights</a></nav><ConversionCtas/><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} /></main>;
}

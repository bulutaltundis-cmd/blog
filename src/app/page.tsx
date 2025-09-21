
import Link from "next/link";
import { promises as fs } from 'fs';

export default async function Home() {
  const file = await fs.readFile(process.cwd() + '/articles.json', 'utf8');
  const articles = JSON.parse(file).slice(-3);

  return (
    <div className="container mx-auto py-12">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">Welcome to My Blog</h1>
        <p className="text-xl text-gray-600 mb-8">The best place to read about the latest and greatest in tech and more.</p>
        <Link href="/articles" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
          Read Articles
        </Link>
      </div>
      <div className="mt-12">
        <h2 className="text-3xl font-bold mb-8 text-center">Recent Articles</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article: any, index: number) => (
            <div key={index} className="border p-4 rounded-lg">
              <h3 className="text-2xl font-bold mb-2">{article.title}</h3>
              <p>{article.content.substring(0, 150)}...</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

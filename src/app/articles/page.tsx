
import Link from "next/link";
import { promises as fs } from 'fs';

export default async function ArticlesPage() {
  const file = await fs.readFile(process.cwd() + '/articles.json', 'utf8');
  const articles = JSON.parse(file);

  return (
    <div className="container mx-auto py-12">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">Articles</h1>
        <Link href="/add-article" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
          Add Article
        </Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {articles.map((article: any, index: number) => (
          <div key={index} className="border p-4 rounded-lg">
            <h2 className="text-2xl font-bold mb-2">{article.title}</h2>
            <p>{article.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

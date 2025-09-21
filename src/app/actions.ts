
'use server'

import { promises as fs } from 'fs';
import { revalidatePath } from 'next/cache';

export async function createArticle(formData: FormData) {
  const title = formData.get('title') as string;
  const content = formData.get('content') as string;

  const file = await fs.readFile(process.cwd() + '/articles.json', 'utf8');
  const articles = JSON.parse(file);

  articles.push({ title, content });

  await fs.writeFile(process.cwd() + '/articles.json', JSON.stringify(articles, null, 2));

  revalidatePath('/articles');
}

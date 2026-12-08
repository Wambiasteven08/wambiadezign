import fs from 'fs';
import matter from 'gray-matter';
import path from 'path';

const getMarkDownContent = (folder: string, slug: string) => {
  const filePath = path.join(/*turbopackIgnore: true*/ process.cwd(), folder, `${slug}.md`);
  const content = fs.readFileSync(filePath, 'utf8');
  const matterResult = matter(content);
  return matterResult;
};

export default getMarkDownContent;

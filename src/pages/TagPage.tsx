import type { CardItem } from '../types';
import { CardGrid } from '../components/CardGrid';
import { getTagEntries } from '../tagRegistry';
import { normalizeTag } from '../utils/tags';

export function TagPage({ tag }: { tag: string }) {
  const displayTag = normalizeTag(tag);
  const entries = getTagEntries(tag);
  const items: CardItem[] = entries.map((entry) => ({
    title: entry.title,
    description: entry.description,
    href: entry.href,
    tags: entry.tags
  }));

  return (
    <main id="main-content" className="site-main flex-1 space-y-8" tabIndex={-1}>
      <div className="content-card p-6 md:p-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-primary">Topic</p>
            <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-primary">
              {`Projects & experience tagged "${displayTag}"`}
            </h1>
            <p className="mt-2 max-w-3xl text-base leading-relaxed text-base-content/85">
              {`Explore ${items.length} related ${items.length === 1 ? 'item' : 'items'} from Axyl Carefoot-Schulz, an applied AI software engineer in Calgary.`}
            </p>
          </div>
          <a href="/" className="btn btn-outline btn-sm rounded-full self-start md:self-center">
            ← Back to Home
          </a>
        </div>
      </div>

      <h2 className="sr-only">Related projects, experience, education, hobbies, and technologies</h2>

      {items.length > 0 ? (
        <CardGrid items={items} grid />
      ) : (
        <div className="alert alert-info">No links found for this tag yet.</div>
      )}
    </main>
  );
}
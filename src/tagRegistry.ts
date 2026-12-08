import { educationItems } from './education';
import { experienceItems } from './experience';
import { hobbies } from './hobbies';
import { projects } from './projects';
import { techItems } from './techStackData';
import { normalizeTag, tagSlug, tagsMatch } from './utils/tags';

export type TagEntryKind = 'project' | 'hobby' | 'experience' | 'education' | 'tech';

export type TagEntry = {
  kind: TagEntryKind;
  title: string;
  description: string;
  href: string;
  tags: string[];
};

const tagLabels = new Set<string>();

const collectTags = (tags: string[]) => {
  tags.forEach((tag) => tagLabels.add(normalizeTag(tag)));
};

projects.forEach((project) => collectTags(project.tags));
hobbies.forEach((hobby) => collectTags(hobby.tags));
experienceItems.forEach((item) => collectTags(item.tags));
educationItems.forEach((item) => collectTags(item.tags));
techItems.forEach((item) => collectTags(item.tags));

export const allTags = [...tagLabels].sort((a, b) => a.localeCompare(b));

const tagBySlug = new Map<string, string>();
const slugCollisions: string[] = [];

allTags.forEach((tag) => {
  const slug = tagSlug(tag);
  const existing = tagBySlug.get(slug);

  if (existing && existing !== tag) {
    slugCollisions.push(`"${slug}" is produced by both "${existing}" and "${tag}"`);
    return;
  }

  tagBySlug.set(slug, tag);
});

if (slugCollisions.length > 0) {
  throw new Error(`Tag slug collisions detected:\n${slugCollisions.join('\n')}`);
}

export function findTagBySlug(slug: string) {
  return tagBySlug.get(slug);
}

export function getTagEntries(tag: string): TagEntry[] {
  const entries: TagEntry[] = [];

  projects
    .filter((project) => project.tags.some((itemTag) => tagsMatch(itemTag, tag)))
    .forEach((project) => {
      entries.push({
        kind: 'project',
        title: project.title,
        description: project.shortDescription || project.description || '',
        href: `/projects/${project.slug}`,
        tags: project.tags
      });
    });

  experienceItems
    .filter((item) => item.tags.some((itemTag) => tagsMatch(itemTag, tag)))
    .forEach((item) => {
      entries.push({
        kind: 'experience',
        title: item.title,
        description: item.meta,
        href: '/#experience',
        tags: item.tags
      });
    });

  educationItems
    .filter((item) => item.tags.some((itemTag) => tagsMatch(itemTag, tag)))
    .forEach((item) => {
      entries.push({
        kind: 'education',
        title: item.title,
        description: item.meta,
        href: '/#education',
        tags: item.tags
      });
    });

  hobbies
    .filter((hobby) => hobby.tags.some((itemTag) => tagsMatch(itemTag, tag)))
    .forEach((hobby) => {
      entries.push({
        kind: 'hobby',
        title: hobby.title,
        description: hobby.shortDescription || hobby.description || '',
        href: `/hobbies/${hobby.slug}`,
        tags: hobby.tags
      });
    });

  techItems
    .filter((item) => item.tags.some((itemTag) => tagsMatch(itemTag, tag)))
    .forEach((item) => {
      entries.push({
        kind: 'tech',
        title: item.name,
        description: item.description,
        href: `/tech-stack#${item.category}`,
        tags: item.tags
      });
    });

  return entries;
}

export function tagItemCount(tag: string) {
  return getTagEntries(tag).length;
}
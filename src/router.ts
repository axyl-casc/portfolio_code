import { hobbies } from './hobbies';
import { projects } from './projects';
import { allTags, findTagBySlug } from './tagRegistry';
import { tagSlug } from './utils/tags';
import type { Hobby, Project } from './types';

type RouteBase = {
  path: string;
  canonicalPath: string;
};

export type Route =
  | (RouteBase & { kind: 'home' })
  | (RouteBase & { kind: 'apps' })
  | (RouteBase & { kind: 'projects' })
  | (RouteBase & { kind: 'hobbies' })
  | (RouteBase & { kind: 'tech-stack' })
  | (RouteBase & { kind: 'project'; project: Project })
  | (RouteBase & { kind: 'hobby'; hobby: Hobby })
  | (RouteBase & { kind: 'tag'; tag: string })
  | (RouteBase & { kind: 'not-found' });

export function normalizePathname(input: string) {
  const pathname = input.split('#')[0].split('?')[0];
  const withLeadingSlash = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const withoutTrailingSlash =
    withLeadingSlash.length > 1 ? withLeadingSlash.replace(/\/+$/, '') : withLeadingSlash;
  const withoutHtml =
    withoutTrailingSlash === '/index.html'
      ? '/'
      : withoutTrailingSlash.endsWith('.html')
        ? withoutTrailingSlash.slice(0, -5)
        : withoutTrailingSlash;

  return withoutHtml || '/';
}

export function resolveRoute(input: string): Route {
  const path = normalizePathname(input);

  if (path === '/') {
    return { kind: 'home', path, canonicalPath: '/' };
  }

  if (path === '/apps') {
    return { kind: 'apps', path, canonicalPath: '/apps' };
  }

  if (path === '/other_projects') {
    return { kind: 'projects', path, canonicalPath: '/other_projects' };
  }

  if (path === '/other_hobbies') {
    return { kind: 'hobbies', path, canonicalPath: '/other_hobbies' };
  }

  if (path === '/tech-stack' || path === '/tech_stack' || path === '/techstack') {
    return { kind: 'tech-stack', path, canonicalPath: '/tech-stack' };
  }

  const projectMatch = path.match(/^\/projects\/([^/]+)$/);

  if (projectMatch) {
    const slug = decodeURIComponent(projectMatch[1]);
    const project = projects.find(
      (item) =>
        item.slug === slug ||
        (item.slug === 'assembly-board-game' && (slug === 'compiled' || slug === 'compiled-game'))
    );

    if (project) {
      return {
        kind: 'project',
        path,
        canonicalPath: `/projects/${project.slug}`,
        project
      };
    }
  }

  const hobbyMatch = path.match(/^\/hobbies\/([^/]+)$/);

  if (hobbyMatch) {
    const slug = decodeURIComponent(hobbyMatch[1]);
    const hobby = hobbies.find((item) => item.slug === slug);

    if (hobby) {
      return {
        kind: 'hobby',
        path,
        canonicalPath: `/hobbies/${hobby.slug}`,
        hobby
      };
    }
  }

  const tagMatch = path.match(/^\/tags\/([^/]+)$/);

  if (tagMatch) {
    const slug = decodeURIComponent(tagMatch[1]);
    const tag = findTagBySlug(slug) ?? findTagBySlug(tagSlug(slug));

    if (tag) {
      return {
        kind: 'tag',
        path,
        canonicalPath: `/tags/${tagSlug(tag)}`,
        tag
      };
    }
  }

  return {
    kind: 'not-found',
    path,
    canonicalPath: path
  };
}

export function allRoutePaths() {
  const paths = new Set<string>(['/', '/apps', '/other_projects', '/other_hobbies', '/tech-stack']);

  projects.forEach((project) => paths.add(`/projects/${project.slug}`));
  hobbies.forEach((hobby) => paths.add(`/hobbies/${hobby.slug}`));
  allTags.forEach((tag) => paths.add(`/tags/${tagSlug(tag)}`));

  return [...paths];
}
import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { Layout } from './layouts/Layout';
import { HomePage } from './pages/HomePage';
import { AppsPage } from './pages/AppsPage';
import { OtherProjectsPage } from './pages/OtherProjectsPage';
import { OtherHobbiesPage } from './pages/OtherHobbiesPage';
import { ProjectPage } from './pages/ProjectPage';
import { HobbyPage } from './pages/HobbyPage';
import { TagPage } from './pages/TagPage';
import { TechStackPage } from './pages/TechStackPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { resolveRoute } from './router';
import { getBreadcrumbs, getSeo } from './seo';

type AppProps = {
  path?: string;
};

function App({ path }: AppProps) {
  const currentPath = path ?? (typeof window !== 'undefined' ? window.location.pathname : '/');
  const route = resolveRoute(currentPath);
  const seo = getSeo(route);
  const breadcrumbs = getBreadcrumbs(route);

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window === 'undefined') {
      return 'dark';
    }

    try {
      const stored = localStorage.getItem('page-theme');
      return stored === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);

    try {
      localStorage.setItem('page-theme', theme);
    } catch {
      // Storage can be unavailable in private browsing or restricted contexts.
    }
  }, [theme]);

  const handleThemeChange = (nextTheme: 'light' | 'dark') => {
    if (typeof document === 'undefined' || !('startViewTransition' in document)) {
      setTheme(nextTheme);
      return;
    }

    document.startViewTransition(() => {
      flushSync(() => {
        setTheme(nextTheme);
        document.documentElement.setAttribute('data-theme', nextTheme);

        try {
          localStorage.setItem('page-theme', nextTheme);
        } catch {
          // Storage can be unavailable in private browsing or restricted contexts.
        }
      });
    });
  };

  useEffect(() => {
    const scrollToHashTarget = () => {
      const hash = window.location.hash.replace('#', '');

      if (!hash) {
        return;
      }

      requestAnimationFrame(() => {
        const target = document.getElementById(hash);

        if (!target) {
          return;
        }

        const collapsibleToggle = target.querySelector<HTMLInputElement>('input[type="checkbox"]');
        if (collapsibleToggle) {
          collapsibleToggle.checked = true;
        }

        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    };

    scrollToHashTarget();
    window.addEventListener('hashchange', scrollToHashTarget);

    return () => {
      window.removeEventListener('hashchange', scrollToHashTarget);
    };
  }, [currentPath]);

  const layoutProps = {
    path: route.canonicalPath,
    seo,
    breadcrumbs,
    theme,
    onThemeChange: handleThemeChange
  };

  if (route.kind === 'apps') {
    return (
      <Layout
        {...layoutProps}
        title="Apps"
        subtitle="Apps by Axyl Carefoot-Schulz."
        headerVariant="minimal"
      >
        <AppsPage />
      </Layout>
    );
  }

  if (route.kind === 'tech-stack') {
    return (
      <Layout
        {...layoutProps}
        title="Tech Stack"
        subtitle="Frontend, Backend, Database, and Server technologies powering my software."
      >
        <TechStackPage />
      </Layout>
    );
  }

  if (route.kind === 'project') {
    return (
      <Layout {...layoutProps}>
        <ProjectPage project={route.project} />
      </Layout>
    );
  }

  if (route.kind === 'hobby') {
    return (
      <Layout {...layoutProps} title={route.hobby.title} subtitle="Hobby details and links.">
        <HobbyPage hobby={route.hobby} />
      </Layout>
    );
  }

  if (route.kind === 'projects') {
    return (
      <Layout {...layoutProps} title="Projects" subtitle="Explore my other projects.">
        <OtherProjectsPage />
      </Layout>
    );
  }

  if (route.kind === 'tag') {
    return (
      <Layout
        {...layoutProps}
        title={`Tag: ${route.tag}`}
        subtitle={`Projects, experience, and technologies tagged ${route.tag}.`}
      >
        <TagPage tag={route.tag} />
      </Layout>
    );
  }

  if (route.kind === 'hobbies') {
    return (
      <Layout {...layoutProps} title="Hobbies" subtitle="Explore my other hobbies.">
        <OtherHobbiesPage />
      </Layout>
    );
  }

  if (route.kind === 'not-found') {
    return (
      <Layout {...layoutProps} title="Page not found" subtitle="The page you requested could not be found.">
        <NotFoundPage />
      </Layout>
    );
  }

  return (
    <Layout {...layoutProps}>
      <HomePage />
    </Layout>
  );
}

export default App;

'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useMemo, useState } from 'react';
import { Burger, Drawer, Modal, Stack, TextInput } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { IconBrandInstagram, IconBrandLinkedinFilled, IconSearch } from '@tabler/icons-react';
import { clinicians, posts, primaryNav, secondaryNav, site, topSocials, type NavLink } from '@/data/site';
import { useContactDrawer } from './ContactDrawer';
import { FacebookCircle } from './FacebookCircle';
import classes from './Header.module.css';

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [drawerOpened, drawer] = useDisclosure(false);
  const openContact = useContactDrawer();
  const [searchOpened, search] = useDisclosure(false);
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const people = clinicians
      .filter((c) => `${c.card?.name ?? c.name} ${c.card?.title ?? c.title}`.toLowerCase().includes(q))
      .slice(0, 7)
      .map((c) => ({ href: `/portfolio/${c.slug}`, label: c.card?.name ?? c.name, sub: c.card?.title ?? c.title }));
    const articles = posts
      .filter((p) => p.title.toLowerCase().includes(q))
      .slice(0, 7)
      .map((p) => ({ href: `/${p.slug}`, label: p.title, sub: p.category }));
    return [...articles, ...people];
  }, [query]);

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  const renderLink = (l: NavLink) => (
    <Link key={l.href} href={l.href} className={classes.link} data-active={isActive(l.href) || undefined}>
      {l.label}
    </Link>
  );

  const socialIcons = { instagram: IconBrandInstagram, facebook: FacebookCircle, linkedin: IconBrandLinkedinFilled };

  return (
    <>
      <div className={`${classes.topbar} site-chrome`}>
        <div className={classes.topbarInner}>
          {topSocials.map((s) => {
            const Icon = socialIcons[s.icon];
            return (
              <a key={s.name} href={s.href} target="_blank" rel="noopener" aria-label={s.name} className={classes.social}>
                <Icon size={18} stroke={2} />
              </a>
            );
          })}
        </div>
      </div>

      <header className={`${classes.sticky} site-chrome`}>
        <div className={classes.inner}>
          <div className={classes.navWrap}>
            <nav className={classes.nav} aria-label="Primary">
              {primaryNav.map(renderLink)}
            </nav>
          </div>

          <Link href="/" className={classes.logoLink} aria-label="Openspaceclinic home">
            <img src="/logo.svg" alt="Logo" width={119} height={65} className={classes.logo} />
          </Link>

          <div className={classes.right}>
            <div className={classes.desktopOnly}>
              <nav className={classes.nav} aria-label="Secondary">
                <div role="button" tabIndex={0} className={classes.link} onClick={openContact}>
                  Contact Us
                </div>
                {secondaryNav.map(renderLink)}
              </nav>
            </div>
            <a href={site.portalUrl} className={classes.login}>
              <span className={classes.loginBtn}>Member login</span>
            </a>
            <button type="button" className={classes.search} aria-label="Search" onClick={search.open}>
              <IconSearch stroke={2} />
            </button>
          </div>

          <div className={classes.mobileOnly}>
            <Burger
              opened={drawerOpened}
              onClick={drawer.toggle}
              aria-label="Open navigation menu"
              size="md"
              lineSize={2}
              color="var(--color-primary)"
              className={classes.burger}
            />
          </div>
        </div>
      </header>

      <Drawer
        opened={drawerOpened}
        onClose={drawer.close}
        position="top"
        size="100%"
        title={<img src="/logo.svg" alt="Logo" width={119} height={65} style={{ width: 80, height: 'auto' }} />}
        zIndex={300}
      >
        <Stack gap={0}>
          {[...primaryNav, ...secondaryNav].map((l) => (
            <Link key={l.href} href={l.href} className={classes.mobileLink} data-active={isActive(l.href) || undefined} onClick={drawer.close}>
              {l.label}
            </Link>
          ))}
          <button
            type="button"
            className={classes.mobileLink}
            onClick={() => {
              drawer.close();
              openContact();
            }}
          >
            Contact Us
          </button>
          <a href={site.portalUrl} style={{ marginTop: 16 }}>
            <span className={classes.loginBtn} style={{ width: '100%', justifyContent: 'center' }}>
              Member login
            </span>
          </a>
        </Stack>
      </Drawer>

      <Modal opened={searchOpened} onClose={search.close} withCloseButton={false} radius={0} size={600} yOffset={80} padding={0}>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            search.close();
            router.push(`/find?q=${encodeURIComponent(query)}`);
          }}
        >
          <TextInput
            data-autofocus
            radius={0}
            size="md"
            placeholder="Search..."
            leftSection={<IconSearch size={18} />}
            value={query}
            onChange={(e) => setQuery(e.currentTarget.value)}
          />
        </form>
        {query.trim() && (
          <div className={classes.results}>
            {results.length === 0 && <p className={classes.resultEmpty}>Nothing found...</p>}
            {results.map((r) => (
              <Link key={r.href} href={r.href} className={classes.result} onClick={search.close}>
                <span className={classes.resultLabel}>{r.label}</span>
                <span className={classes.resultSub}>{r.sub}</span>
              </Link>
            ))}
          </div>
        )}
      </Modal>
    </>
  );
}

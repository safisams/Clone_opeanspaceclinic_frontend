import classes from './SimplePage.module.css';

/** Plain CMS page (privacy policy, terms): mx-auto max-w-[1200px] px-4 py-8 md:px-8 md:py-12 min-h-[60vh] */
export function SimplePage({ title, html }: { title: string; html: string }) {
  return (
    <div className={classes.wrap}>
      <h1 className={classes.title}>{title}</h1>
      <div className={`${classes.prose} simple-page-content`} dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
}

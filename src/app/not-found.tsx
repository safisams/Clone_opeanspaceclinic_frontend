import { ContactTrigger } from '@/components/ContactDrawer';
import classes from './not-found.module.css';

export default function NotFound() {
  return (
    <div className={`${classes.page} nf-page`}>
      <div className={classes.left}>
        <div className={classes.brand}>
          <img src="/logo.svg" alt="Logo" width={48} height={26} />
          <span>Openspaceclinic</span>
        </div>
        <h1 className={classes.title}>Page not found</h1>
        <p className={classes.text}>The page you’re looking for doesn’t exist or may have moved.</p>
        <div className={classes.actions}>
          <ContactTrigger className={classes.btn}>Contact us</ContactTrigger>
        </div>
      </div>
      <div className={classes.right}>
        <img src="/images/errorImg.jpg" alt="" className={classes.image} />
      </div>
    </div>
  );
}

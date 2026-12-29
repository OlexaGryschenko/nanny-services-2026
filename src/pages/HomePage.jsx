import { Link } from 'react-router-dom';
import css from './HomePage.module.css';
import { FiArrowUpRight, FiCheck } from 'react-icons/fi';

export const HomePage = () => {
  return (
    <section className={css.page}>
      <div className={css.heroCard}>
        <div className={css.content}>
          <h1 className={css.title}>Make Life Easier for the Family:</h1>
          <p className={css.subtitle}>
            Find Babysitters Online for All Occasions
          </p>
          <Link to="/nannies" className={css.ctaBtn}>
            <span>Get started</span>
            <FiArrowUpRight
              size={20}
              className={css.arrow}
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className={css.media}>
          <div className={css.statCard}>
            <div className={css.checkIcon} aria-hidden="true">
             <FiCheck size={30} strokeWidth={2.5} />
            </div>
            <div>
              <p className={css.statLabel}>Experienced nannies</p>
              <p className={css.statValue}>15,000</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomePage;
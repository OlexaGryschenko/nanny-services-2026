import css from './EmptyState.module.css';

export const EmptyState = ({ title, description, action, children }) => {
  return (
    <div className={css.box}>
      {title && <h2 className={css.title}>{title}</h2>}
      {description && <p className={css.description}>{description}</p>}
      {action && <div className={css.action}>{action}</div>}
      {children}
    </div>
  );
};

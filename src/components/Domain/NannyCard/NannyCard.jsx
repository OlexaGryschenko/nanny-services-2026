import { useState } from "react";
import css from "./NannyCard.module.css";
import { FiMapPin, FiStar, FiHeart } from "react-icons/fi";

const calculateAge = (birthday) => {
  if (!birthday) return null;
  const birthDate = new Date(birthday);
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();

  if (
    monthDiff < 0 ||
    (monthDiff === 0 && today.getDate() < birthDate.getDate())
  ) {
    age -= 1;
  }

  return age;
};

export const NannyCard = ({
  nanny,
  isFavorite,
  onToggleFavorite,
  onMakeAppointment,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const age = calculateAge(nanny.birthday);
  const charactersText = Array.isArray(nanny.characters)
    ? nanny.characters.join(", ")
    : "";

  return (
    <article className={css.card}>
      <div className={css.avatarWrapper}>
        <img
          src={nanny.avatar_url}
          alt={nanny.name}
          className={css.avatar}
          loading="lazy"
        />
        <span className={css.onlineDot} aria-hidden="true" />
      </div>

      <div className={css.content}>
        <div className={css.header}>
          <div>
            <p className={css.subtitle}>Nanny</p>
            <h2 className={css.name}>{nanny.name}</h2>
          </div>

          <div className={css.metaGroup}>
            <ul className={css.metaList}>
              <li className={css.metaItem}>
                <span aria-hidden="true">
                  <FiMapPin size={16} aria-hidden="true" />
                  </span>
                <span>{nanny.location}</span>
              </li>
              <li className={css.metaItem}>
                <span className={css.star} aria-hidden="true">
                 <FiStar
                  size={16}
                  className={css.star}
                  fill="currentColor"
                  aria-hidden="true"
                />
                </span>
                <span>Rating: {nanny.rating}</span>
              </li>
              <li className={css.metaItem}>
                <span>
                  Price / 1 hour:{" "}
                  <span className={css.price}>{nanny.price_per_hour}$</span>
                </span>
              </li>
            </ul>

            <button
              type="button"
              className={`${css.favoriteBtn} ${
                isFavorite ? css.favoriteActive : ""
              }`}
              onClick={() => onToggleFavorite(nanny.id)}
              aria-label={
                isFavorite ? "Remove from favorites" : "Add to favorites"
              }
              aria-pressed={isFavorite}
            >
              <FiHeart
                size={26}
                fill={isFavorite ? "currentColor" : "none"}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        <ul className={css.badges}>
          {age !== null && (
            <li className={css.badge}>
              Age: <span className={css.ageValue}>{age}</span>
            </li>
          )}
          <li className={css.badge}>
            Experience:{" "}
            <span className={css.badgeValue}>{nanny.experience}</span>
          </li>
          <li className={css.badge}>
            Kids Age: <span className={css.badgeValue}>{nanny.kids_age}</span>
          </li>
          <li className={css.badge}>
            Characters:{" "}
            <span className={`${css.badgeValue} ${css.capitalize}`}>
              {charactersText}
            </span>
          </li>
          <li className={css.badge}>
            Education: <span className={css.badgeValue}>{nanny.education}</span>
          </li>
        </ul>

        <p className={css.about}>{nanny.about}</p>

        {!isExpanded ? (
          <button
            type="button"
            className={css.readMoreBtn}
            onClick={() => setIsExpanded(true)}
          >
            Read more
          </button>
        ) : (
          <div className={css.expandedSection}>
            {Array.isArray(nanny.reviews) && nanny.reviews.length > 0 && (
              <ul className={css.reviewsList}>
                {nanny.reviews.map((review, index) => (
                  <li
                    key={`${review.reviewer}-${index}`}
                    className={css.review}
                  >
                    <div className={css.reviewHeader}>
                      <div className={css.reviewAvatar} aria-hidden="true">
                        {review.reviewer?.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className={css.reviewerName}>{review.reviewer}</p>
                        <p className={css.reviewRating}>
                          <span className={css.star} aria-hidden="true">
                            <FiStar
                            size={16}
                            className={css.star}
                            fill="currentColor"
                            aria-hidden="true"
                          />
                          </span>{" "}
                          {review.rating.toFixed(1)}
                        </p>
                      </div>
                    </div>
                    <p className={css.reviewComment}>{review.comment}</p>
                  </li>
                ))}
              </ul>
            )}

            <button
              type="button"
              className={css.appointmentBtn}
              onClick={() => onMakeAppointment(nanny)}
            >
              Make an appointment
            </button>
          </div>
        )}
      </div>
    </article>
  );
};

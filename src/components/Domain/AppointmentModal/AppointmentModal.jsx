import { useState, useRef, useCallback } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import toast from "react-hot-toast";
import { Modal } from "@/components/Core/Modal/Modal";
import { useClickOutside } from "@/hooks/useClickOutside";
import { useEscapeKey } from "@/hooks/useEscapeKey";
import { appointmentSchema } from "@/schemas/appointmentSchema";
import css from "./AppointmentModal.module.css";
import { FiClock } from "react-icons/fi";
import { useWatch } from "react-hook-form";
import { TIME_SLOTS } from "@/constants/time-slots";

const DEFAULT_VALUES = {
  address: "",
  phone: "+380",
  childAge: "",
  time: "00:00",
  email: "",
  parentName: "",
  comment: "",
};

const AppointmentForm = ({ nanny, onClose }) => {
  const [isTimeOpen, setIsTimeOpen] = useState(false);
  const timeRef = useRef(null);

  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(appointmentSchema),
    defaultValues: DEFAULT_VALUES,
  });

  const selectedTime = useWatch({
    control,
    name: "time",
  });

  const closeTimeDropdown = useCallback(() => {
    setIsTimeOpen(false);
  }, []);

  const handleTimeEscape = useCallback((event) => {
    event?.stopImmediatePropagation();
    setIsTimeOpen(false);
  }, []);

  useClickOutside(timeRef, closeTimeDropdown, isTimeOpen);
  useEscapeKey(handleTimeEscape, isTimeOpen, true);

  const handleSelectTime = (slot) => {
    setValue("time", slot, { shouldValidate: true, shouldDirty: true });
    setIsTimeOpen(false);
  };

  const onSubmit = (data) => {
    console.info("Appointment payload:", { nannyId: nanny.id, ...data });
    toast.success(`Appointment request sent to ${nanny.name}!`);
    onClose();
  };

  return (
    <>
      <h2 className={css.title}>Make an appointment with a babysitter</h2>
      <p className={css.description}>
        Arranging a meeting with a caregiver for your child is the first step to
        creating a safe and comfortable environment. Fill out the form below so
        we can match you with the perfect care partner.
      </p>

      <div className={css.nannyInfo}>
        <img
          src={nanny.avatar_url}
          alt={nanny.name}
          className={css.nannyAvatar}
        />
        <div>
          <p className={css.nannyLabel}>Your nanny</p>
          <p className={css.nannyName}>{nanny.name}</p>
        </div>
      </div>

      <form className={css.form} onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className={css.row}>
          <div className={css.field}>
            <input
              type="text"
              placeholder="Address"
              className={`${css.input} ${errors.address ? css.inputError : ""}`}
              {...register("address")}
            />
            {errors.address && (
              <p className={css.error}>{errors.address.message}</p>
            )}
          </div>

          <div className={css.field}>
            <input
              type="tel"
              placeholder="+380"
              className={`${css.input} ${errors.phone ? css.inputError : ""}`}
              {...register("phone")}
            />
            {errors.phone && (
              <p className={css.error}>{errors.phone.message}</p>
            )}
          </div>
        </div>

        <div className={css.row}>
          <div className={css.field}>
            <input
              type="text"
              placeholder="Child's age"
              className={`${css.input} ${errors.childAge ? css.inputError : ""}`}
              {...register("childAge")}
            />
            {errors.childAge && (
              <p className={css.error}>{errors.childAge.message}</p>
            )}
          </div>

          <div className={css.field} ref={timeRef}>
            <button
              type="button"
              className={`${css.input} ${css.timeTrigger} ${
                errors.time ? css.inputError : ""
              }`}
              onClick={() => setIsTimeOpen((prev) => !prev)}
              aria-haspopup="listbox"
              aria-expanded={isTimeOpen}
            >
              <span>{selectedTime || "00:00"}</span>
              <span aria-hidden="true">
                <FiClock
                  className={css.clockIcon}
                  size={20}
                  aria-hidden="true"
                />
              </span>
            </button>

            {isTimeOpen && (
              <div className={css.timeDropdown}>
                <p id="meeting-time-label" className={css.dropdownTitle}>
                  Meeting time
                </p>
                <ul
                  role="listbox"
                  aria-labelledby="meeting-time-label"
                  className={css.timeList}
                >
                  {TIME_SLOTS.map((slot) => (
                    <li key={slot} role="none">
                      <button
                        type="button"
                        role="option"
                        aria-selected={selectedTime === slot}
                        onClick={() => handleSelectTime(slot)}
                      >
                        {slot}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {errors.time && <p className={css.error}>{errors.time.message}</p>}
          </div>
        </div>

        <div className={css.field}>
          <input
            type="email"
            placeholder="Email"
            className={`${css.input} ${errors.email ? css.inputError : ""}`}
            {...register("email")}
          />
          {errors.email && <p className={css.error}>{errors.email.message}</p>}
        </div>

        <div className={css.field}>
          <input
            type="text"
            placeholder="Father's or mother's name"
            className={`${css.input} ${
              errors.parentName ? css.inputError : ""
            }`}
            {...register("parentName")}
          />
          {errors.parentName && (
            <p className={css.error}>{errors.parentName.message}</p>
          )}
        </div>

        <div className={css.field}>
          <textarea
            rows={4}
            placeholder="Comment"
            className={`${css.input} ${css.textarea} ${
              errors.comment ? css.inputError : ""
            }`}
            {...register("comment")}
          />
          {errors.comment && (
            <p className={css.error}>{errors.comment.message}</p>
          )}
        </div>

        <button type="submit" className={css.submitBtn} disabled={isSubmitting}>
          Send
        </button>
      </form>
    </>
  );
};

export const AppointmentModal = ({ isOpen, onClose, nanny }) => {
  if (!nanny) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      ariaLabel={`Make an appointment with ${nanny.name}`}
    >
      {isOpen && (
        <AppointmentForm key={nanny.id} nanny={nanny} onClose={onClose} />
      )}
    </Modal>
  );
};

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import toast from 'react-hot-toast';
import { Modal } from '@/components/Core/Modal/Modal';
import { useAuth } from '@/hooks/useAuth';
import { loginSchema, registerSchema } from '@/schemas/authSchemas';
import { getAuthErrorMessage } from '@/utils/getAuthErrorMessage';
import css from './AuthModal.module.css';
import { FiEye, FiEyeOff } from 'react-icons/fi';

const COPY = {
  login: {
    title: 'Log In',
    description:
      'Welcome back! Please enter your credentials to access your account and continue your babysitter search.',
    submitLabel: 'Log In',
    successMessage: 'Welcome back!',
  },
  register: {
    title: 'Registration',
    description:
      'Thank you for your interest in our platform! In order to register, we need some information. Please provide us with the following information.',
    submitLabel: 'Sign Up',
    successMessage: 'Account created successfully!',
  },
};

export const AuthModal = ({ isOpen, onClose, mode = 'login' }) => {
  const { login, register: registerUser } = useAuth();
  const [showPassword, setShowPassword] = useState(false);

  const isRegister = mode === 'register';
  const copy = COPY[isRegister ? 'register' : 'login'];

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(isRegister ? registerSchema : loginSchema),
    defaultValues: { name: '', email: '', password: '' },
  });

  useEffect(() => {
    if (isOpen) {
      reset({ name: '', email: '', password: '' });
      
    }
  }, [isOpen, mode, reset]);

 


  const onSubmit = async (data) => {
    try {
      if (isRegister) {
        await registerUser(data.name, data.email, data.password);
      } else {
        await login(data.email, data.password);
      }
      toast.success(copy.successMessage);
      reset();
      onClose();
    } catch (error) {
      toast.error(getAuthErrorMessage(error.code));
    }
  };

   const handleClose = () => {
    setShowPassword(false);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} ariaLabel={copy.title}>
      <h2 className={css.title}>{copy.title}</h2>
      <p className={css.description}>{copy.description}</p>

      <form className={css.form} onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className={css.fields}>
          {isRegister && (
            <div className={css.field}>
              <input
                type="text"
                placeholder="Name"
                autoComplete="name"
                className={`${css.input} ${errors.name ? css.inputError : ''}`}
                {...register('name')}
              />
              {errors.name && (
                <p className={css.error}>{errors.name.message}</p>
              )}
            </div>
          )}

          <div className={css.field}>
            <input
              type="email"
              placeholder="Email"
              autoComplete="email"
              className={`${css.input} ${errors.email ? css.inputError : ''}`}
              {...register('email')}
            />
            {errors.email && (
              <p className={css.error}>{errors.email.message}</p>
            )}
          </div>

          <div className={css.field}>
            <div className={css.passwordWrapper}>
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Password"
                autoComplete={isRegister ? 'new-password' : 'current-password'}
                className={`${css.input} ${css.passwordInput} ${
                  errors.password ? css.inputError : ''
                }`}
                {...register('password')}
              />
              <button
                type="button"
                className={css.eyeBtn}
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ?
                
              (
    <FiEye size={20} aria-hidden="true" />
  ) : (
    <FiEyeOff size={20} aria-hidden="true" />
  )
                
                }
              </button>
            </div>
            {errors.password && (
              <p className={css.error}>{errors.password.message}</p>
            )}
          </div>
        </div>

        <button
          type="submit"
          className={css.submitBtn}
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Please wait...' : copy.submitLabel}
        </button>
      </form>
    </Modal>
  );
};

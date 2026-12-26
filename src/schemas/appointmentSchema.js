import * as yup from 'yup';

export const appointmentSchema = yup.object({
  address: yup
    .string()
    .trim()
    .min(5, 'Address must be at least 5 characters')
    .required('Address is required'),
  phone: yup
    .string()
    .trim()
    .matches(/^\+?[0-9\s\-()]{10,16}$/, 'Enter a valid phone number (e.g. +380...)')
    .required('Phone number is required'),
  childAge: yup
    .string()
    .trim()
    .required("Child's age is required"),
  time: yup
    .string()
    .trim()
    .matches(/^([01]\d|2[0-3]):([0-5]\d)$/, 'Select a valid time')
    .required('Meeting time is required'),
  email: yup
    .string()
    .trim()
    .email('Enter a valid email address')
    .required('Email is required'),
  parentName: yup
    .string()
    .trim()
    .min(2, 'Name must be at least 2 characters')
    .required("Father's or mother's name is required"),
  comment: yup
    .string()
    .trim()
    .min(5, 'Comment must be at least 5 characters')
    .required('Comment is required'),
});

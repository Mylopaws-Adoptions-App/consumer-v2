import { PreferredOption } from '@/types/enum';
import { z } from 'zod';

// Regex for Indian phone numbers
// Matches formats:
// - 10 digits: 9876543210
// - With optional +91 prefix: +919876543210
// - With optional 91 prefix: 919876543210
// - With optional spaces/hyphens: +91 98765-43210
const INDIAN_PHONE_REGEX = /^(?:(?:\+|91)?[6-9][0-9]{9})$/;

// Regex for name validation
// Allows:
// - Letters (both cases)
// - Numbers
// - Spaces between words
// - Common Indian name special characters like dots and spaces
const NAME_REGEX = /^[a-zA-Z]+([\s.]?[a-zA-Z]+)*$/;

const phoneNumberValidation = z
  .string({
    required_error: 'Phone number is required',
    invalid_type_error: 'Phone number must be a string',
  })
  .min(10, 'Phone number must be at least 10 digits')
  .max(13, 'Phone number cannot exceed 13 characters')
  .regex(INDIAN_PHONE_REGEX, 'Please enter a valid Indian phone number')
  .transform((phone) => {
    // Normalize phone number to E.164 format (+91XXXXXXXXXX)
    phone = phone.replace(/[\s-]/g, ''); // Remove spaces and hyphens
    if (phone.length === 10) {
      return `+91${phone}`;
    }
    if (phone.startsWith('91') && phone.length === 12) {
      return `+${phone}`;
    }
    if (phone.startsWith('+91') && phone.length === 13) {
      return phone;
    }
    return phone;
  });

export const loginFormSchema = z.object({
  phone: phoneNumberValidation,
});

export const signupFormSchema = z.object({
  name: z
    .string({
      required_error: 'Name is required',
      invalid_type_error: 'Name must be a string',
    })
    .min(2, 'Name must be at least 2 characters')
    .max(50, 'Name cannot exceed 50 characters')
    .regex(
      NAME_REGEX,
      'Name can only contain letters, optional spaces between words, and dots'
    )
    .transform((name) => name.trim()),

  phone: phoneNumberValidation,
  preference: z.nativeEnum(PreferredOption),
});

export const otpValidationFormSchema = z.object({
  otp: z
    .string()
    .length(6, { message: 'OTP must be 6 digits' })
    .regex(/^\d+$/, { message: 'OTP must only contain digits' }),
});

export type LoginFormData = z.infer<typeof loginFormSchema>;

export type SignupFormData = z.infer<typeof signupFormSchema>;

export type OtpValidationFormData = z.infer<typeof otpValidationFormSchema>;

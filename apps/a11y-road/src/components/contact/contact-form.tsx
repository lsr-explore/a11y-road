'use client';

import { useState } from 'react';
import { A11yDemo } from '../a11y-demo';
import { useA11yMode } from '../providers/a11y-mode-provider';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export const ContactForm = () => {
  const { isAccessible } = useA11yMode();
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const newErrors: FormErrors = {};

    if (!formData.get('name')) newErrors.name = 'Name is required';
    if (!formData.get('email')) newErrors.email = 'Email is required';
    if (!formData.get('message')) newErrors.message = 'Message is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setSubmitted(false);
      return;
    }

    setErrors({});
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800 rounded-lg p-6 text-center">
        <p className="text-green-800 dark:text-green-200 font-medium">
          Thank you! Your message has been sent. We&apos;ll get back to you soon.
        </p>
      </div>
    );
  }

  if (isAccessible) {
    return (
      <form onSubmit={handleSubmit} noValidate className="space-y-6" data-a11y-name="Contact form">
        <A11yDemo instanceId="contact-form-labels" label="Name field group">
          <label
            htmlFor="name"
            className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1"
            data-a11y-name="Name field group"
          >
            Full Name
          </label>
          <A11yDemo instanceId="contact-focus-indicator" label="Name input">
            <input
              type="text"
              id="name"
              name="name"
              data-a11y-name="Name input"
              className="w-full px-4 py-2 border border-input rounded-lg focus:outline-2 focus:outline-teal-600 dark:focus:outline-teal-400 focus:border-teal-600"
              aria-describedby={errors.name ? 'name-error' : undefined}
              aria-invalid={errors.name ? true : undefined}
            />
          </A11yDemo>
          {errors.name && (
            <A11yDemo instanceId="contact-error-announcement" label="Name error message">
              <p
                id="name-error"
                role="alert"
                className="mt-1 text-sm text-red-600 dark:text-red-400"
                data-a11y-name="Name error message"
              >
                {errors.name}
              </p>
            </A11yDemo>
          )}
        </A11yDemo>

        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1"
          >
            Email Address
          </label>
          <input
            type="email"
            id="email"
            name="email"
            data-a11y-name="Email input"
            className="w-full px-4 py-2 border border-input rounded-lg focus:outline-2 focus:outline-teal-600 dark:focus:outline-teal-400 focus:border-teal-600"
            aria-describedby={errors.email ? 'email-error' : undefined}
            aria-invalid={errors.email ? true : undefined}
          />
          {errors.email && (
            <p
              id="email-error"
              role="alert"
              className="mt-1 text-sm text-red-600 dark:text-red-400"
            >
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="message"
            className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1"
          >
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            data-a11y-name="Message input"
            className="w-full px-4 py-2 border border-input rounded-lg focus:outline-2 focus:outline-teal-600 dark:focus:outline-teal-400 focus:border-teal-600"
            aria-describedby={errors.message ? 'message-error' : undefined}
            aria-invalid={errors.message ? true : undefined}
          />
          {errors.message && (
            <p
              id="message-error"
              role="alert"
              className="mt-1 text-sm text-red-600 dark:text-red-400"
            >
              {errors.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          data-a11y-name="Send message button"
          className="px-6 py-3 bg-teal-700 text-white font-semibold rounded-lg hover:bg-teal-800 transition-colors focus:outline-2 focus:outline-offset-2 focus:outline-teal-600 dark:focus:outline-teal-400"
        >
          Send Message
        </button>
      </form>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6" data-a11y-name="Contact form">
      <A11yDemo instanceId="contact-form-labels" label="Name field group">
        <A11yDemo instanceId="contact-focus-indicator" label="Name input">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            data-a11y-name="Name input"
            className="w-full px-4 py-2 border border-input rounded-lg outline-none"
            style={{ outline: 'none' }}
          />
        </A11yDemo>
        {errors.name && (
          <A11yDemo instanceId="contact-error-announcement" label="Name error message">
            <p
              className="mt-1 text-sm text-red-600 dark:text-red-400"
              data-a11y-name="Name error message"
            >
              {errors.name}
            </p>
          </A11yDemo>
        )}
      </A11yDemo>

      <div>
        <input
          type="email"
          name="email"
          placeholder="Email Address"
          data-a11y-name="Email input"
          className="w-full px-4 py-2 border border-input rounded-lg outline-none"
          style={{ outline: 'none' }}
        />
        {errors.email && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.email}</p>
        )}
      </div>

      <div>
        <textarea
          name="message"
          placeholder="Message"
          rows={5}
          data-a11y-name="Message input"
          className="w-full px-4 py-2 border border-input rounded-lg outline-none"
          style={{ outline: 'none' }}
        />
        {errors.message && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.message}</p>
        )}
      </div>

      <button
        type="submit"
        data-a11y-name="Send message button"
        className="px-6 py-3 bg-teal-700 text-white font-semibold rounded-lg hover:bg-teal-800 transition-colors"
        style={{ outline: 'none' }}
      >
        Send Message
      </button>
    </form>
  );
};

'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Terminal, X } from 'lucide-react';
import Button from './reusable/Button';
import FormInput from './reusable/FormInput';
import FormTextarea from './reusable/FormTextarea';

export interface HireCategory {
  id: number;
  value: string;
  name: string;
}

interface HireMeModalProps {
  showModal: () => void;
  modal: boolean;
  categories: HireCategory[];
}

export default function HireMeModal({
  showModal,
  modal,
  categories,
}: HireMeModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState(categories[0]?.value ?? 'web');
  const [details, setDetails] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!modal) {
      setSubmitted(false);
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') showModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modal, showModal]);

  if (!modal) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setName('');
    setEmail('');
    setDetails('');
  };

  return (
    <div
      className="font-mono fixed inset-0 z-50"
      role="dialog"
      aria-modal="true"
      aria-label="Hire Me Modal"
    >
      <div
        onClick={showModal}
        className="bg-black/70 backdrop-blur-[2px] fixed inset-0 w-full h-full z-20"
      />
      <div className="flex flex-col items-center justify-center h-full w-full p-4">
        <div className="w-full max-w-lg z-30 pixel-panel overflow-hidden">
          {/* Terminal Titlebar */}
          <div className="flex items-center justify-between px-4 py-3 bg-coder-border-light text-white dark:bg-ternary-dark border-b-2 border-coder-border-light dark:border-coder-border-dark">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-coder-green" />
              <span className="font-pixel text-xs tracking-wider">
                ./hire_me.sh
              </span>
            </div>
            <button
              type="button"
              className="p-1 text-gray-300 hover:text-coder-green transition-colors"
              onClick={showModal}
              aria-label="Close Modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-5 max-h-[75vh] overflow-y-auto">
            {submitted ? (
              <div className="py-6 text-center space-y-4">
                <CheckCircle2 className="w-10 h-10 text-coder-green-dark dark:text-coder-green mx-auto" />
                <p className="font-pixel text-sm text-gray-900 dark:text-coder-green">
                  [200 OK] REQUEST_DISPATCHED
                </p>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                  Thanks for reaching out! You can also email directly at{' '}
                  <a
                    href="mailto:nuruddinnaim@gmail.com"
                    className="underline text-coder-green-dark dark:text-coder-cyan"
                  >
                    nuruddinnaim@gmail.com
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={showModal}
                  className="pixel-btn px-5 py-2"
                >
                  CLOSE_WINDOW
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-left">
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {'// Tell me about the project you want to build'}
                </p>
                <FormInput
                  label="Full Name"
                  inputIdentifier="hire-name"
                  val={name}
                  onValueChange={setName}
                />
                <FormInput
                  label="Email"
                  inputIdentifier="hire-email"
                  inputType="email"
                  val={email}
                  onValueChange={setEmail}
                />

                <div>
                  <label
                    className="block mb-1.5 text-xs font-pixel uppercase tracking-wider text-gray-700 dark:text-gray-300"
                    htmlFor="project"
                  >
                    Project Type
                  </label>
                  <select
                    className="w-full px-3 py-2 border-2 border-coder-border-light dark:border-coder-border-dark text-sm bg-secondary-light dark:bg-primary-dark text-gray-900 dark:text-gray-100 focus:ring-0 focus:border-coder-green-dark dark:focus:border-coder-green"
                    id="project"
                    name="project"
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    required
                    aria-label="Project Category"
                  >
                    {categories.map((category) => (
                      <option key={category.id} value={category.value}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                </div>

                <FormTextarea
                  label="Details"
                  textareaIdentifier="details"
                  val={details}
                  onValueChange={setDetails}
                />

                <div className="flex items-center justify-end gap-3 pt-2">
                  <Button
                    title="CANCEL"
                    type="button"
                    className="pixel-btn-secondary px-4 py-2"
                    onClick={showModal}
                    aria-label="Close Modal"
                  />
                  <Button
                    title="SEND_REQUEST"
                    className="pixel-btn px-5 py-2"
                    type="submit"
                    aria-label="Submit Request"
                  />
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

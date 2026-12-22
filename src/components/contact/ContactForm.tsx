'use client';

import { useState, type FormEvent } from 'react';
import { CheckCircle2, Terminal } from 'lucide-react';
import Button from '../reusable/Button';
import FormInput from '../reusable/FormInput';
import FormTextarea from '../reusable/FormTextarea';

export default function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  return (
    <div className="w-full md:w-7/12">
      <div className="pixel-panel overflow-hidden text-left">
        <div className="flex items-center justify-between px-4 py-2.5 bg-coder-border-light text-white dark:bg-ternary-dark border-b-2 border-coder-border-light dark:border-coder-border-dark">
          <div className="flex items-center gap-2 font-mono text-xs">
            <Terminal className="w-4 h-4 text-coder-green" />
            <span>./send_message.sh</span>
          </div>
          <span className="font-pixel text-[10px] text-coder-green">POST</span>
        </div>

        <div className="p-6 sm:p-8">
          <h2 className="font-pixel text-lg sm:text-xl text-gray-900 dark:text-white mb-2">
            GET_IN_TOUCH
          </h2>
          <p className="font-mono text-xs text-gray-500 dark:text-gray-400 mb-6">
            {'// Fill in the payload below to dispatch a message'}
          </p>

          {sent && (
            <div className="mb-6 p-4 border-2 border-coder-green-dark dark:border-coder-green bg-emerald-50 dark:bg-coder-green/10 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-coder-green-dark dark:text-coder-green flex-shrink-0 mt-0.5" />
              <div className="font-mono text-xs sm:text-sm">
                <p className="font-pixel text-xs text-coder-green-dark dark:text-coder-green mb-1">
                  [200 OK] MESSAGE_SENT
                </p>
                <p className="text-gray-700 dark:text-gray-300">
                  Thanks for reaching out! I will get back to you soon.
                </p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="font-mono space-y-5">
            <FormInput
              label="Full Name"
              inputIdentifier="name"
              val={name}
              onValueChange={setName}
            />
            <FormInput
              label="Email"
              inputIdentifier="email"
              inputType="email"
              val={email}
              onValueChange={setEmail}
            />
            <FormInput
              label="Subject"
              inputIdentifier="subject"
              val={subject}
              onValueChange={setSubject}
            />
            <FormTextarea
              label="Message"
              textareaIdentifier="message"
              val={message}
              onValueChange={setMessage}
            />

            <div className="pt-2">
              <Button
                title="DISPATCH_MESSAGE"
                className="pixel-btn px-6 py-3 gap-2"
                type="submit"
                aria-label="Send Message"
              />
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

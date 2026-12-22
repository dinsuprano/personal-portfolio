import type { Metadata } from 'next';
import ContactForm from '@/components/contact/ContactForm';
import ContactDetails, {
  type ContactItem,
} from '@/components/contact/ContactDetails';

export const metadata: Metadata = {
  title: 'Contact',
};

const contacts: ContactItem[] = [
  {
    id: 1,
    name: 'Malaysia (GMT+8)',
    icon: 'map-pin',
  },
  {
    id: 2,
    name: 'nuruddinnaim@gmail.com',
    icon: 'mail',
    href: 'mailto:nuruddinnaim@gmail.com',
  },
  {
    id: 3,
    name: 'github.com/dinsuprano',
    icon: 'phone',
    href: 'https://github.com/dinsuprano',
  },
];

export default function ContactPage() {
  return (
    <div className="container mx-auto py-8 sm:py-12">
      <div className="mb-8 border-b-2 border-coder-border-light dark:border-coder-border-dark pb-4">
        <p className="font-mono text-xs text-coder-green-dark dark:text-coder-green mb-1">
          {'$ ssh contact@nuruddin.dev'}
        </p>
        <h1 className="font-pixel text-xl sm:text-2xl text-gray-900 dark:text-white tracking-wide">
          CONTACT_TERMINAL
        </h1>
      </div>

      <div className="flex flex-col-reverse md:flex-row gap-8 items-start">
        <ContactForm />
        <ContactDetails contacts={contacts} />
      </div>
    </div>
  );
}

import { FileJson, Mail, MapPin, Phone } from 'lucide-react';

export type ContactIconName = 'map-pin' | 'mail' | 'phone';

export interface ContactItem {
  id: number;
  name: string;
  icon: ContactIconName;
  href?: string;
}

function ContactIcon({ icon }: { icon: ContactIconName }) {
  const className =
    'w-4 h-4 text-coder-green-dark dark:text-coder-green mr-3 mt-1 flex-shrink-0';
  switch (icon) {
    case 'map-pin':
      return <MapPin className={className} />;
    case 'mail':
      return <Mail className={className} />;
    case 'phone':
      return <Phone className={className} />;
  }
}

export default function ContactDetails({
  contacts,
}: {
  contacts: ContactItem[];
}) {
  return (
    <div className="w-full md:w-5/12">
      <div className="pixel-panel overflow-hidden text-left">
        <div className="flex items-center justify-between px-4 py-2.5 bg-ternary-light dark:bg-ternary-dark border-b-2 border-coder-border-light dark:border-coder-border-dark">
          <div className="flex items-center gap-2 font-mono text-xs text-gray-800 dark:text-gray-200">
            <FileJson className="w-4 h-4 text-coder-green-dark dark:text-coder-cyan" />
            <span>contact.json</span>
          </div>
          <span className="font-pixel text-[10px] text-gray-500 dark:text-coder-amber">
            READONLY
          </span>
        </div>

        <div className="p-6 sm:p-8">
          <h2 className="font-pixel text-lg sm:text-xl text-gray-900 dark:text-white mb-6">
            CONTACT_DETAILS
          </h2>
          <ul className="font-mono space-y-4">
            {contacts.map((contact) => (
              <li
                className="flex items-start p-3 border border-gray-300 dark:border-coder-border-dark bg-secondary-light dark:bg-primary-dark"
                key={contact.id}
              >
                <ContactIcon icon={contact.icon} />
                {contact.href ? (
                  <a
                    href={contact.href}
                    className="text-xs sm:text-sm text-gray-800 dark:text-gray-200 hover:text-coder-green-dark dark:hover:text-coder-green hover:underline break-all"
                  >
                    {contact.name}
                  </a>
                ) : (
                  <span className="text-xs sm:text-sm text-gray-800 dark:text-gray-200">
                    {contact.name}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

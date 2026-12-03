import { FaWhatsapp } from 'react-icons/fa';
import { useLocation } from 'react-router-dom';
import ScrollTopFab from './ScrollTopFab';
import { useBookCall } from './bookCall/BookCallContext';
import { WHATSAPP_CHAT_URL } from '../lib/socialLinks';

export default function FloatingActions() {
  const { pathname } = useLocation();
  const { open } = useBookCall();
  const showChat = !/^\/(admin|login|team)(\/|$)/i.test(pathname);

  if (open) return null;

  return (
    <div className="ndx-floating-actions">
      <ScrollTopFab />
      {showChat && (
        <a
          className="ndx-whatsapp-fab"
          href={WHATSAPP_CHAT_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with BalochDev on WhatsApp"
          title="Chat on WhatsApp"
        >
          <FaWhatsapp aria-hidden />
        </a>
      )}
    </div>
  );
}

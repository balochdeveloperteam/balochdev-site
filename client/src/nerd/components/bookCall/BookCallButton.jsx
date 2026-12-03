import { CAL_URL, openCalInNewTab, REQUEST_CALL_URL } from '../../lib/bookCall';
import { useBookCall } from './BookCallContext';

/**
 * Primary CTA: opens in-page Cal.com modal.
 * Pass `newTab` to open the public booking destination in a separate tab.
 */
export default function BookCallButton({
  children = 'Book a call',
  className = 'ndx-btn',
  newTab = false,
  type = 'button',
  ...rest
}) {
  const { openBookCall } = useBookCall();

  if (newTab) {
    return (
      <a
        href={CAL_URL || REQUEST_CALL_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        {...rest}
      >
        {children}
      </a>
    );
  }

  const { onClick, ...btnRest } = rest;
  return (
    <button
      type={type}
      className={className}
      {...btnRest}
      onClick={(e) => {
        onClick?.(e);
        if (!e.defaultPrevented) openBookCall();
      }}
    >
      {children}
    </button>
  );
}

export { openCalInNewTab };

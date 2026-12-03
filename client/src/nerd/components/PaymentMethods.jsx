import { SiBinance, SiPaypal } from 'react-icons/si';
import { TbBuildingBank, TbCash, TbCreditCard, TbWallet, TbWorld } from 'react-icons/tb';
import { CASH_PAYMENT_COUNTRIES, LOCAL_PAYMENT_COUNTRIES, ONLINE_PAYMENT_NOTE } from '../data/payments';
import './paymentMethods.css';

const METHODS = [
  { title: 'Cards', details: 'Credit and debit cards', Icon: TbCreditCard },
  { title: 'PayPal', details: 'Online payment', Icon: SiPaypal },
  { title: 'Binance', details: 'Online payment', Icon: SiBinance },
  { title: 'Crypto wallets', details: 'Wallet payments', Icon: TbWallet },
  { title: 'Local payment', details: LOCAL_PAYMENT_COUNTRIES, Icon: TbWorld },
  { title: 'Sberbank', details: 'Bank transfers in Russia', Icon: TbBuildingBank },
  { title: 'Cash by arrangement', details: CASH_PAYMENT_COUNTRIES, Icon: TbCash },
];

export default function PaymentMethods({ compact = false }) {
  if (compact) {
    return (
      <ul className="ndx-payment-icons" aria-label="Accepted payment methods" role="list">
        {METHODS.map((method) => (
          <li key={method.title} title={method.title}>
            <method.Icon aria-hidden />
            <span className="sr-only">{method.title}</span>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <div className="ndx-payment-options">
      <ul>
        {METHODS.map((method) => (
          <li key={method.title}>
            <method.Icon aria-hidden />
            <div><strong>{method.title}</strong><span>{method.details}</span></div>
          </li>
        ))}
      </ul>
      <p>{ONLINE_PAYMENT_NOTE}</p>
    </div>
  );
}

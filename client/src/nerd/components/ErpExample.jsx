import { useState } from 'react';
import { TbBox, TbTruckDelivery, TbShoppingCart } from 'react-icons/tb';

const copy = {
  en: {
    title:'One order, three teams',
    intro:'A customer orders 120 units. Change the stock on hand to see what sales can promise and what purchasing needs to buy.',
    label:'Stock on hand', fields:['Units ordered','Reserved for dispatch','Still to buy'],
    details:[
      ['Sales and inventory','Reserve only the units available. Show sales staff the remaining quantity before they confirm a delivery date.'],
      ['Purchasing and approvals','Send a request for the shortage to a buyer. You choose the order value that needs a manager’s approval.'],
      ['Dispatch and accounting','Match the quantities shipped against the order. Send the invoice details to your accounting software or export them for review.']
    ],
    faq:[
      ['Can we keep our accounting software?', 'Yes, if it supports the data exchange you need. We check its API or import format with a sample invoice before quoting a direct connection.'],
      ['How do we move from spreadsheets?', 'Start with products, suppliers and opening balances. We test a sample import, compare totals with your records and agree how to handle duplicates before moving the rest.'],
      ['Do we need an ERP or a CRM?', 'A CRM handles leads, quotes and follow-ups. An ERP connects confirmed orders to stock, purchasing and finance. We can link the two if your sales team already uses a CRM.']
    ]
  },
  fa: {
    title:'یک سفارش، سه واحد کاری',
    intro:'مشتری ۱۲۰ عدد کالا سفارش داده است. موجودی انبار را تغییر دهید تا ببینید چه تعداد آماده ارسال است و چه تعداد باید خریداری شود.',
    label:'موجودی انبار', fields:['تعداد سفارش','رزرو شده برای ارسال','نیاز به خرید'],
    details:[
      ['فروش و انبار','سامانه فقط به اندازه موجودی انبار کالا رزرو می‌کند. تیم فروش پیش از اعلام تاریخ تحویل، کسری را می‌بیند.'],
      ['خرید و تأیید درخواست','درخواست خرید به اندازه کسری کالا برای مسئول خرید ارسال می‌شود. شما تعیین می‌کنید خرید از چه مبلغی به تأیید مدیر نیاز دارد.'],
      ['ارسال و حسابداری','تعداد اقلام ارسال‌شده با سفارش تطبیق داده می‌شود. اطلاعات فاکتور را می‌توان به نرم‌افزار حسابداری فرستاد یا برای بررسی از آن خروجی گرفت.']
    ],
    faq:[
      ['آیا می‌توانیم نرم‌افزار حسابداری فعلی را نگه داریم؟','اگر نرم‌افزار شما امکان تبادل اطلاعات را داشته باشد، بله. پیش از اعلام هزینه، اتصال یا ورود اطلاعات را با یک فاکتور نمونه بررسی می‌کنیم.'],
      ['چطور اطلاعات اکسل را منتقل می‌کنید؟','ابتدا بخشی از فهرست کالاها، تأمین‌کنندگان و مانده‌های اولیه را وارد می‌کنیم. پس از تطبیق جمع ارقام و بررسی موارد تکراری، بقیه اطلاعات را منتقل می‌کنیم.'],
      ['تفاوت ERP و CRM چیست؟','با CRM می‌توانید سرنخ‌های فروش، پیش‌فاکتورها و پیگیری‌ها را مدیریت کنید. ERP سفارش قطعی را به انبار، خرید و حسابداری متصل می‌کند. امکان اتصال این دو سامانه را هم بررسی می‌کنیم.']
    ]
  },
  ar: {
    title:'طلب واحد وثلاثة أقسام',
    intro:'طلب عميل ١٢٠ قطعة. غيّر الكمية المتاحة في المخزن لترى عدد القطع الجاهزة للشحن والكمية التي يحتاج قسم المشتريات إلى طلبها.',
    label:'الكمية المتاحة', fields:['الكمية المطلوبة','المحجوز للشحن','المطلوب شراؤه'],
    details:[
      ['المبيعات والمخزون','يحجز النظام الكمية المتاحة فقط. يرى فريق المبيعات مقدار النقص قبل تحديد موعد التسليم للعميل.'],
      ['المشتريات والموافقات','يتلقى مسؤول المشتريات طلبًا بالكمية الناقصة. تحدد أنت المبلغ الذي يستلزم موافقة المدير.'],
      ['الشحن والمحاسبة','يطابق النظام الكمية المشحونة مع الطلب. يمكن إرسال بيانات الفاتورة إلى برنامج المحاسبة أو تصديرها للمراجعة.']
    ],
    faq:[
      ['هل يمكننا الاحتفاظ ببرنامج المحاسبة الحالي؟','نعم، إذا كان يدعم تبادل البيانات المطلوبة. نختبر الربط أو استيراد البيانات بفاتورة تجريبية قبل تحديد تكلفة التكامل.'],
      ['كيف تنقلون البيانات من ملفات إكسل؟','نبدأ بعينة من المنتجات والموردين والأرصدة الافتتاحية. نطابق الإجماليات مع سجلاتكم ونتفق على طريقة معالجة التكرار قبل نقل الباقي.'],
      ['ما الفرق بين ERP وCRM؟','يساعد نظام إدارة علاقات العملاء على متابعة العملاء المحتملين وعروض الأسعار. ويربط نظام تخطيط الموارد الطلبات المؤكدة بالمخزون والمشتريات والحسابات. ويمكننا دراسة الربط بين النظامين.']
    ]
  }
};

const icons = [TbShoppingCart, TbTruckDelivery, TbBox];

export default function ErpExample({lang='en'}){
  const [stock,setStock] = useState(85);
  const t = copy[lang];
  const format = new Intl.NumberFormat(lang==='ar'?'ar-EG':lang).format;
  const values = [120, Math.min(120, stock), Math.max(0,120-stock)];
  return <section className="erp-example v-wrap">
    <div className="v-chapter">
      <div><h2>{t.title}</h2><p>{t.intro}</p></div>
      <div className="erp-demo">
        <label htmlFor="erp-stock">{t.label} <b>{format(stock)}</b></label>
        <input id="erp-stock" type="range" min="0" max="150" value={stock}
          onChange={event=>setStock(Number(event.target.value))}/>
        <dl aria-live="polite" aria-atomic="true">{t.fields.map((field,i)=>{
          const Icon=icons[i];
          return <div key={field}><dt><Icon aria-hidden/>{field}</dt><dd>{format(values[i])}</dd></div>;
        })}</dl>
      </div>
    </div>
    <div className="erp-steps">{t.details.map(([title,body],i)=>
      <div key={title}><small>{format(i+1)}</small><h3>{title}</h3><p>{body}</p></div>)}</div>
    <div className="erp-faq">{t.faq.map(([q,a])=>
      <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
  </section>;
}

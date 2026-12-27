export function onRequestGet({request}) {
  const country=request.cf?.country;
  const language=country==='IR'?'fa':['QA','AE','OM','BH','SA','KW'].includes(country)?'ar':null;
  return Response.json({language},{headers:{'Cache-Control':'private, no-store','X-Robots-Tag':'noindex'}});
}

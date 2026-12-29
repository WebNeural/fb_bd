const loginPanel=document.getElementById('loginPanel');
const dashboard=document.getElementById('dashboard');
const loginStatus=document.getElementById('loginStatus');
const showLogin=(msg,type='error')=>
{
  loginStatus.className='status show '+type;
  loginStatus.textContent=msg
}
;
const readTickets=()=>
{
  try
  {
    return JSON.parse(localStorage.getItem('farham_tickets')||'[]')
  }
  catch(e)
  {
    return []
  }
}
;
const escapeHtml=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const faDate=s=>{try{return new Date(s).toLocaleString('fa-IR')}catch(e){return s||''}};
function renderTickets(){
 const tickets=readTickets();
 document.getElementById('ticketCount').textContent=new Intl.NumberFormat('fa-IR').format(tickets.length)+' پیام ثبت‌شده';
 const box=document.getElementById('tickets');
 if(!tickets.length){box.className='glass empty';box.innerHTML='<strong>صندوق پیام‌ها خالی است</strong><br><br>هنوز پیامی در همین مرورگر ثبت نشده است.';return}
 box.className='';
 box.innerHTML=tickets.map(t=>`<article class="ticket">
  <div class="ticket-head"><div><h3>${escapeHtml(t.name)}</h3><div class="meta">شماره تماس: ${escapeHtml(t.phone)}<br>تاریخ ثبت: ${escapeHtml(faDate(t.createdAt))}</div></div><span class="pill">درخواست جدید</span></div>
  <div class="message">${escapeHtml(t.message||'')}</div>
  ${(t.attachments&&t.attachments.length)?`<div class="meta"><strong>فایل‌های پیوست:</strong></div><div class="attachments">${t.attachments.map((f,i)=>`<div style="margin:9px 0"><a class="back" href="${f.data}" download="${escapeHtml(f.name)}">${escapeHtml(f.name)} (${(f.size/1024).toFixed(0)} KB) — دانلود فایل</a>${/^image\\//i.test(f.type)?`<br><a href="${f.data}" target="_blank" rel="noopener"><img src="${f.data}" alt="${escapeHtml(f.name)}" style="max-width:180px;max-height:140px;object-fit:contain;border-radius:10px;margin-top:7px"></a>`:''}</div>`).join('')}</div>`:''}
  <div class="actions"><button class="btn secondary" data-delete="${escapeHtml(t.id)}">حذف پیام</button></div>
 </article>`).join('');
 box.querySelectorAll('[data-delete]').forEach(btn=>btn.addEventListener('click',()=>{
   const id=btn.getAttribute('data-delete');
   localStorage.setItem('farham_tickets',JSON.stringify(readTickets().filter(t=>t.id!==id)));
   renderTickets();
 }));
}
document.getElementById('loginForm').addEventListener('submit',e=>{
 e.preventDefault();
 const username=document.getElementById('username').value.trim();
 const password=document.getElementById('password').value;
 if(username==='farham1' && password==='123456'){
   loginPanel.classList.add('hidden');
   dashboard.classList.remove('hidden');
   renderTickets();
 }else showLogin('نام کاربری یا رمز عبور اشتباه است.');
});
document.getElementById('logoutBtn').addEventListener('click',()=>{
 dashboard.classList.add('hidden');loginPanel.classList.remove('hidden');
 document.getElementById('loginForm').reset();loginStatus.className='status';
});
window.addEventListener('storage',e=>{if(e.key==='farham_tickets'&&!dashboard.classList.contains('hidden'))renderTickets()});

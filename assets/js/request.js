const fa = n => new Intl.NumberFormat('fa-IR').format(n);
const normalize = s => String(s).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).trim();
let a,b,op,correct;
function newCaptcha()
{
  a=Math.floor(Math.random()*9)+1;
  b=Math.floor(Math.random()*9)+1;
  op=Math.random()<.5?'+':'−';
  correct=op==='+'?a+b:a-b;
  document.getElementById('question').textContent=`${fa(a)} ${op} ${fa(b)} = ؟`;
  document.getElementById('answer').value=''
}
newCaptcha();
const status=document.getElementById('status');
function show(type,msg)
{
  status.className='status show '+type;
  status.textContent=msg;
}
function showSuccess()
{
  document.getElementById('successScreen').classList.add('show');
}
document.getElementById('successDone').addEventListener('click',()=>document.getElementById('successScreen').classList.remove('show'));
document.getElementById('requestForm').addEventListener('submit',e=>{
e.preventDefault();
const name=document.getElementById('fullname').value.trim(),phone=document.getElementById('phone').value.trim(),message=document.getElementById('message').value.trim(),answer=normalize(document.getElementById('answer').value);
const selectedFiles=[...document.getElementById('attachments').files];
status.className='status';
if(!name||!phone){show('error','لطفاً نام و نام خانوادگی و شماره تلفن را وارد کن.');return}
if(!/^[+\d۰-۹٠-٩()\-\s]{7,20}$/.test(phone)){show('error','شماره تلفن واردشده معتبر به نظر نمی‌رسد.');return}
if(answer!==String(correct)){show('error','پاسخ کپچا درست نیست؛ دوباره امتحان کن.');newCaptcha();return}
// ذخیره تیکت در همین مرورگر؛ پنل مدیریت در همین دستگاه آن را می‌خواند.
const ticket={
id: (Date.now().toString(36)+Math.random().toString(36).slice(2,8)),
name,
phone,
message: document.getElementById('message').value.trim(),
createdAt: new Date().toISOString()
};
try{
const tickets=JSON.parse(localStorage.getItem('farham_tickets')||'[]');
tickets.unshift(ticket);
localStorage.setItem('farham_tickets',JSON.stringify(tickets));
document.getElementById('requestForm').reset();
newCaptcha();
showSuccess();
}catch(err){
show('error','ذخیره پیام در این مرورگر ممکن نشد. لطفاً فضای ذخیره‌سازی مرورگر را بررسی کن.');
}
});

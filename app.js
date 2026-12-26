const $ = (s)=>document.querySelector(s);
const $$ = (s)=>document.querySelectorAll(s);
let lang = 'fa', cart = [], pendingOtp = null, pendingRepair = null;
const readUser = ()=>{try{return JSON.parse(localStorage.getItem('nexfixUser')||'null')}catch{return null}};
const saveUser = (u)=>localStorage.setItem('nexfixUser',JSON.stringify(u));
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2400)}
function t(fa,en){return lang==='fa'?fa:en}
function setLanguage(next){lang=next;document.documentElement.lang=lang;document.body.dir=lang==='fa'?'rtl':'ltr';$('#langToggle').textContent=lang==='fa'?'EN':'FA';$$('[data-fa]').forEach(el=>{const val=el.dataset[lang];if(val!==undefined)el.innerHTML=val});$('#phone').placeholder=lang==='fa'?'09xxxxxxxxx':'+ country code';}
$('#langToggle').addEventListener('click',()=>setLanguage(lang==='fa'?'en':'fa'));
$('#menuBtn').addEventListener('click',()=>$('.nav').classList.toggle('open'));
$$('.nav a').forEach(a=>a.addEventListener('click',()=>$('.nav').classList.remove('open')));
function makeCode(){return 'NEX-'+Math.random().toString(36).slice(2,7).toUpperCase()}
function refreshAccount(){const u=readUser();if(u){$('#cardName').textContent=u.name||'NEXFIX MEMBER';$('#cardNumber').textContent=(u.phone||'0000000000').replace(/\D/g,'').slice(-8).replace(/(\d{4})(\d{4})/,'$1 $2');$('#inviteCode').textContent=u.inviteCode||'NEX-NEW';$('#accountBtn').textContent=t('حساب من','My account');}else{$('#cardName').textContent='YOUR NAME';$('#cardNumber').textContent='0000 0000';$('#inviteCode').textContent='NEX-NEW';$('#accountBtn').textContent=t('ورود / عضویت','Sign in')}}
function openModal(){ $('#modalBackdrop').hidden=false;$('#authMessage').textContent='';$('#authStepPhone').hidden=false;$('#authStepOtp').hidden=true; }
function closeModal(){ $('#modalBackdrop').hidden=true; }
$('#accountBtn').addEventListener('click',openModal);$('#clubLogin').addEventListener('click',openModal);$('#modalClose').addEventListener('click',closeModal);
$('#modalBackdrop').addEventListener('click',e=>{if(e.target.id==='modalBackdrop')closeModal()});
$('#sendOtp').addEventListener('click',()=>{const phone=$('#authPhone').value.trim();if(!/^\+?[0-9۰-۹٠-٩\s-]{8,15}$/.test(phone)){ $('#authMessage').textContent=t('شماره موبایل معتبر وارد کن.','Enter a valid phone number.');return;}pendingOtp=String(Math.floor(100000+Math.random()*900000));$('#authStepPhone').hidden=true;$('#authStepOtp').hidden=false;$('#demoOtp').textContent=t('کد آزمایشی: ','Demo code: ')+pendingOtp;$('#authMessage').textContent=t('در نسخه واقعی، پیامک ارسال می‌شود.','In production, an SMS will be sent.');});
$('#verifyOtp').addEventListener('click',()=>{if($('#otpInput').value.trim()!==pendingOtp){$('#authMessage').textContent=t('کد واردشده صحیح نیست.','Incorrect code.');return;}const phone=$('#authPhone').value.trim();let u=readUser()||{phone,inviteCode:makeCode(),orders:0,repairs:0,successfulReferrals:0};u.phone=phone;u.inviteCode=u.inviteCode||makeCode();u.referralUsed=$('#refInput').value.trim().toUpperCase();saveUser(u);refreshAccount();closeModal();toast(t('کارت عضویت آزمایشی ساخته شد.','Demo membership created.'));});
$('#repairForm').addEventListener('submit',e=>{e.preventDefault();pendingRepair={type:$('#deviceType').value,model:$('#deviceModel').value.trim(),issue:$('#issue').value.trim(),phone:$('#phone').value.trim()};if(!/^\+?[0-9۰-۹٠-٩\s-]{8,15}$/.test(pendingRepair.phone)){toast(t('شماره موبایل معتبر وارد کن.','Enter a valid phone number.'));return;}$('#authPhone').value=pendingRepair.phone;openModal();$('#authMessage').textContent=t('برای ثبت درخواست، شماره موبایل باید تأیید شود.','Verify your phone number to submit the repair request.');});
$$('.add-btn').forEach(btn=>btn.addEventListener('click',()=>{cart.push(btn.dataset.product);$('#cartCount').textContent=t(`${cart.length} محصول در سبد خرید` , `${cart.length} item(s) in cart`);toast(t('به سبد خرید آزمایشی اضافه شد.','Added to demo cart.'));}));
$('#cartBtn').addEventListener('click',()=>toast(cart.length?t('سبد خرید آزمایشی: '+cart.join('، '),'Demo cart: '+cart.join(', ')):t('سبد خریدت خالی است.','Your cart is empty.')));
$('#copyInvite').addEventListener('click',async()=>{const code=$('#inviteCode').textContent;try{await navigator.clipboard.writeText(code);toast(t('کد دعوت کپی شد.','Referral code copied.'));}catch{toast(code)}});
refreshAccount();setLanguage('fa');

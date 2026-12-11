(function(){
var $=function(id){return document.getElementById(id)};
function esc(t){var d=document.createElement('div');d.textContent=t;return d.innerHTML}
/* hero transactions */
const cats = {
      Groceries: ['#EAF4EF', '#075C3E'], Takeaway: ['#FDF1D6', '#6B4A05'], Income: ['#E8EEFB', '#1E3A8A'],
      Subscriptions: ['#ECEAF6', '#4C3D8F'], Transport: ['#F1EFEA', '#474C55'], Rent: ['#FBEAEA', '#8F1D1D']
    };
    const txRaw = [
      ['Albert Heijn', 'Groceries', '−€42.18'], ['Salary', 'Income', '+€1,860.00'], ['Thuisbezorgd', 'Takeaway', '−€23.40'],
      ['Spotify', 'Subscriptions', '−€11.99'], ['NS train', 'Transport', '−€8.60'], ['Rent', 'Rent', '−€725.00']
    ];
    $('txList').innerHTML=txRaw.map(function(t,i){
  var c=cats[t[1]];
  return '<div class="row" style="display:flex;align-items:center;gap:12px;padding:11px 0;border-bottom:1px solid #F0EFEA;animation-delay:'+(0.6+i*0.18)+'s">'+
  '<span style="flex:1;min-width:0;font-size:14px">'+esc(t[0])+'</span>'+
  '<span class="chip" style="font-size:12px;font-weight:600;padding:4px 10px;border-radius:6px;background:'+c[0]+';color:'+c[1]+';animation-delay:'+(0.9+i*0.18)+'s">'+t[1]+'</span>'+
  '<span style="width:84px;text-align:right;font-family:\'JetBrains Mono\',monospace;font-size:14px;color:'+(t[2][0]==='+'?'#0B7A53':'#15171B')+'">'+t[2]+'</span></div>';
}).join('');
/* auto chat demo */
const chat = [
      ['p', 'Weekly report: you spent €214. Groceries €96, takeaway €58. The takeaway number has been noted.'],
      ['u', 'can I afford concert tickets? €85'],
      ['p', 'Yes. After rent on the 1st you still have €340. Want me to take it from your Fun pot?'],
      ['u', 'do it'],
      ['p', 'Done. Fun pot: €45 left. Scream the lyrics for me.']
    ];
    
var step=0, bub='max-width:80%;padding:11px 15px;font-size:15px;line-height:1.45;border-radius:18px;';
function drawDemo(){
  var h='';
  for(var i=0;i<step&&i<chat.length;i++){
    var p=chat[i][0]==='p';
    h+='<div class="chip" style="'+bub+(p?'align-self:flex-start;background:#23272E;color:#F2F3F5;border-bottom-left-radius:6px':'align-self:flex-end;background:#0B7A53;color:#fff;border-bottom-right-radius:6px')+'">'+esc(chat[i][1])+'</div>';
  }
  if(step<chat.length&&chat[step][0]==='p') h+='<div style="align-self:flex-start;background:#23272E;border-radius:18px;padding:14px 18px;display:flex;gap:6px" aria-label="Penny is typing"><span class="dt" style="width:7px;height:7px;border-radius:50%;background:#9AA0A9"></span><span class="dt" style="width:7px;height:7px;border-radius:50%;background:#9AA0A9;animation-delay:.2s"></span><span class="dt" style="width:7px;height:7px;border-radius:50%;background:#9AA0A9;animation-delay:.4s"></span></div>';
  $('demoChat').innerHTML=h;
}
drawDemo(); setInterval(function(){step=step>=7?0:step+1;drawDemo()},1800);
/* perks */
var perks=['Bank link (PSD2) + CSV import', 'Unlimited pots and goals', 'Investments, crypto & pension', 'Subscription and bill trackers', 'Forecasts until payday', 'Telegram & WhatsApp assistant', 'Automatic updates'];
$('perkList').innerHTML=perks.map(function(p){return '<div style="display:flex;gap:10px;align-items:center"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9EE6C4" stroke-width="3" aria-hidden="true"><path d="M5 12l5 5 9-10"></path></svg>'+esc(p)+'</div>'}).join('');
/* faq */
const faqData = [
      ['Is my bank data safe?', 'It stays on your own computer in an encrypted vault that opens with your password. Penny has no server storing your transactions.'],
      ['Which banks work?', 'Penny connects through a read-only PSD2 link. If your bank is not supported (yet), export a CSV from your banking app and import it. That works with practically any bank.'],
      ['Can Penny move my money?', 'No. The bank connection is read-only. When you tell the bot to "move €50 to Japan trip", that moves money between pots inside Penny, not at your bank.'],
      ['Is it a subscription?', 'No. You pay once (€29 at launch, normally €39) and updates are included.'],
      ['Does it work on Mac?', 'Not yet. Penny is a Windows app. You can open it from your phone, iPad or another computer through the browser while on the same wifi.'],
      ['Do I need Telegram or WhatsApp?', 'No, the bot is optional. Everything works in the app itself. The bot is just handy if you want updates without opening anything.'],
      ['Which languages are there?', 'English by default, plus Dutch and the 10 most spoken languages in the world. Change it in Settings.'],
      ['What happens after the 30-day trial?', 'You buy Penny once to keep using it. If you don’t, nothing gets charged.']
    ];
    
var open=0;
function drawFaq(){
  $('faqList').innerHTML=faqData.map(function(f,i){var o=open===i;
    return '<div style="border-top:1px solid #D6D5CE"><button data-i="'+i+'" aria-expanded="'+o+'" style="width:100%;background:none;border:0;padding:22px 0;display:flex;justify-content:space-between;align-items:center;gap:16px;font:600 18px Inter,sans-serif;color:#15171B;text-align:left;cursor:pointer">'+esc(f[0])+'<span style="font-size:26px;font-weight:400;color:#0B7A53;transition:transform .3s;transform:rotate('+(o?45:0)+'deg)">+</span></button>'+
    (o?'<p class="row" style="margin:0 0 22px;font-size:16px;line-height:1.65;color:#474C55;max-width:700px">'+esc(f[1])+'</p>':'')+'</div>'}).join('');
}
$('faqList').addEventListener('click',function(e){var b=e.target.closest('button[data-i]');if(!b)return;var i=+b.dataset.i;open=open===i?-1:i;drawFaq()});
drawFaq();
/* local chatbot: keyword rules, no API */
function answer(q){var s=q.toLowerCase();
var rules = [
      [/price|cost|how much|€|euro|\bpay\b|expensive|cheap/, "Right now I'm free: Penny is in beta, grab the installer with the Download button. Later it'll be €29 once at launch, normally €39. No subscription. That's roughly two takeaways, and I'll stop you ordering a third."],
      [/trial|free|try|download|beta/, "The beta is free: hit Download, run Penny-Setup.exe and I install myself. If Windows gets nervous, click More info, then Run anyway. I promise I'm only judging your spending."],
      [/bank|psd2|csv|ing|rabo|abn|bunq|revolut/, "I connect through a read-only PSD2 link, so I can look but never touch. If your bank isn't supported, export a CSV and drop it in. I eat CSVs for breakfast."],
      [/safe|secur|privacy|data|hack|encrypt|cloud/, "Your data lives on your own computer in an encrypted vault that only your password opens. I don't even have a server to leak from. Very hard to hack a server that doesn't exist."],
      [/crypto|bitcoin|btc|eth|stock|etf|invest|pension/, "Stocks, ETFs, crypto, pension and savings, all in one list. I track them. I don't predict them. Anyone who says they can is selling a course."],
      [/telegram|whatsapp|bot|message|text/, "Hook me up to Telegram or WhatsApp and I'll send daily or weekly check-ins, warn you before bills, and answer stuff like 'can I afford this?'. Spoiler: sometimes no."],
      [/mac|linux|apple|windows|pc|install/, "I'm a Windows app for now. On your phone or iPad you can open me in the browser on the same wifi. Mac users: I see you. Not yet."],
      [/phone|ipad|mobile|tablet|android|iphone/, "Open me in the browser on your phone or iPad while you're on the same wifi as your PC. Or just chat with me on Telegram or WhatsApp."],
      [/language|dutch|nederlands|english|spanish|taal/, "English by default, plus Dutch and the 10 most spoken languages in the world. I'm judgemental about spending in all of them."],
      [/save|saving|pot|goal|budget/, "Make pots like 'Japan trip' or 'Emergency fund', set a target and a date, and I'll tell you how much to put aside each month. Gentle nagging included."],
      [/update/, "Updates install automatically. New features show up, you do nothing. Best kind of chore."],
      [/setup|set up|how long|minutes|difficult|hard to/, "Setup takes about five minutes: install, pick a language, set a password, connect your bank or drop a CSV. Shorter than finding the remote."],
      [/categor|sort|label|tag/, "I sort every transaction into categories automatically. Wrong one? Fix it once and I'll remember. Unlike your ex."],
      [/subscription|cancel|forgot|recurring/, "I spot recurring payments and show when they renew. Including that trial you 'definitely cancelled'."],
      [/forecast|predict|payday|end of month/, "I look at your fixed costs and habits and show where your balance is heading until payday. Like a weather forecast, but for your wallet."],
      [/account|multiple|several|partner|shared|together/, "You can add several bank accounts and see them in one overview. Everything in one place, no tab-juggling."],
      [/offline|internet|wifi/, "I run on your PC, so the app works offline. The bank link and the Telegram/WhatsApp bot need internet, obviously. I'm a coin, not a wizard."],
      [/delete|remove|uninstall|export|backup/, "Your data is a file on your own computer, so you're in charge of it. Uninstall me and it's gone from my side, because it was never on my side."],
      [/refund|money back|support|contact|help|problem|bug/, "For support or anything account-related, mail [YOUR CONTACT EMAIL]. A human will answer. Probably a better speller than me."],
      [/student|young|first job|broke/, "Honestly, I was built for this. First salary, first rent, first 'where did it all go?'. I'll show you where."],
      [/business|company|freelanc|invoice|btw|tax/, "I'm made for personal money, not business bookkeeping. For invoices and taxes you want an accountant. I'd only make it weirder."],
      [/\bai\b|claude|gpt|smart|chatgpt/, "I'm a scripted coin on this website, so no cloud brain here. The real app's assistant is a lot smarter. I'm the intern."],
      [/love|marry|date|cute/, "I'm flattered, but I'm already committed. To your savings goals."],
      [/joke|funny|laugh/, "Why did the coin refuse to go to the party? It didn't want to make any cents. I'll see myself out. Into your savings pot."],
      [/lambo|rich|million|get rich/, "I can't make you rich. I can make you notice the €4.99 app you forgot to cancel in 2023. It's a start."],
      [/who are you|what are you|your name|penny\?/, "I'm Penny: a money app with a face. I sort your transactions, watch your savings and investments, and talk back. Mostly helpfully."],
      [/\bhi\b|hello|\bhey\b|hallo|\byo\b/, "Hey! Ask me about price, banks, safety, investments, or the bot. Or ask for a joke, I have exactly one."],
      [/thank|thanks|bedankt/, "Anytime. I don't charge per question. That would be a subscription, and we don't do those."]
    ];
    for (var k=0;k<rules.length;k++) if(rules[k][0].test(s)) return rules[k][1];
  return "Good question. Possibly too good for a coin. Try asking about price, banks, safety, investments or the Telegram bot.";}
var bot=[{from:'p',text:"Hi! I'm Penny. Technically a coin, emotionally a financial advisor. Ask me anything about the app."}], typing=false;
var bb='max-width:85%;padding:10px 14px;font-size:14px;line-height:1.5;border-radius:16px;';
function drawBot(){
  var h=typing?'<div style="align-self:flex-start;background:#EFEEE8;border-radius:16px;padding:12px 16px;display:flex;gap:5px" aria-label="Penny is typing"><span class="dt" style="width:6px;height:6px;border-radius:50%;background:#6B7079"></span><span class="dt" style="width:6px;height:6px;border-radius:50%;background:#6B7079;animation-delay:.2s"></span><span class="dt" style="width:6px;height:6px;border-radius:50%;background:#6B7079;animation-delay:.4s"></span></div>':'';
  h+=bot.slice().reverse().map(function(m){var p=m.from==='p';return '<div class="row" style="'+bb+(p?'align-self:flex-start;background:#EFEEE8;color:#15171B;border-bottom-left-radius:5px':'align-self:flex-end;background:#0B7A53;color:#fff;border-bottom-right-radius:5px')+'">'+esc(m.text)+'</div>'}).join('');
  $('botLog').innerHTML=h;
}
function send(t){t=(t||'').trim();if(!t||typing)return;bot.push({from:'u',text:t});typing=true;drawBot();
  var r=answer(t);setTimeout(function(){bot.push({from:'p',text:r});typing=false;drawBot()},600+Math.min(r.length*8,1200));}
['How much is it?','Is my data safe?','Which banks?','Tell me a joke'].forEach(function(l){var b=document.createElement('button');b.type='button';b.textContent=l;b.style.cssText='flex:none;background:#fff;border:1px solid #D6D5CE;border-radius:999px;padding:8px 12px;font:500 13px Inter,sans-serif;color:#15171B;cursor:pointer';b.onclick=function(){send(l)};$('botChips').appendChild(b)});
function toggle(){var p=$('botPanel'),o=p.hidden;p.hidden=!o;p.style.display=o?'flex':'none';if(o)p.classList.add('chip');$('botLabel').textContent=o?'Close':'Ask Penny';if(o)$('botInput').focus();}
$('botToggle').onclick=toggle;$('botClose').onclick=toggle;
$('botForm').onsubmit=function(e){e.preventDefault();var i=$('botInput');send(i.value);i.value=''};
drawBot();
})();

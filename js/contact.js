(function(){
  var f=document.getElementById('enquiry');if(!f)return;
  var WA='919582572886',MAIL='info@akshaguniting.com',st=f.querySelector('.status');
  var rules={name:function(v){return v.trim().length>=2||'Enter your name.'},
    phone:function(v){return /^(?:\+?91)?[\s-]?[6-9]\d{4}[\s-]?\d{5}$/.test(v.trim())||'Enter a valid 10-digit Indian mobile number.'},
    email:function(v){return !v.trim()||/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())||'Enter a valid email address, or leave it blank.'},
    message:function(v){return v.trim().length>=10||'Describe your requirement in at least 10 characters.'}};
  function check(el){var r=rules[el.name];if(!r)return true;var ok=r(el.value),e=el.parentNode.querySelector('.err');
    el.setAttribute('aria-invalid',ok!==true);e.textContent=ok===true?'':ok;return ok===true}
  f.addEventListener('input',function(e){if(e.target.getAttribute('aria-invalid')==='true')check(e.target)});
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var bad=[].filter.call(f.querySelectorAll('input,textarea'),function(el){return !check(el)});
    if(bad.length){bad[0].focus();return}
    var v=function(n){return f.elements[n].value.trim()};
    var msg='Hello AKSHA GUNITING,\nI would like to enquire about: '+v('service')+'.\n\nName: '+v('name')+'\nPhone: '+v('phone')+(v('email')?'\nEmail: '+v('email'):'')+'\n\nDetails: '+v('message');
    var wa='https://wa.me/'+WA+'?text='+encodeURIComponent(msg),
        ml='mailto:'+MAIL+'?subject='+encodeURIComponent('Enquiry: '+v('service'))+'&body='+encodeURIComponent(msg);
    st.hidden=false;
    st.innerHTML='Your enquiry is ready. Nothing has been sent yet. Choose how to send it: <a href="'+wa+'" target="_blank" rel="noopener"><b>WhatsApp</b></a> or <a href="'+ml+'"><b>Email</b></a>.';
    st.focus&&st.setAttribute('tabindex','-1');st.focus();
  });
})();

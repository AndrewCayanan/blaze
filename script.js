window.addEventListener('scroll',function(){document.getElementById('header').classList.toggle('scrolled',window.scrollY>10)});
document.getElementById('hamburger').addEventListener('click',function(){this.classList.toggle('open');document.getElementById('navLinks').classList.toggle('open')});
document.querySelectorAll('.nav-links li a').forEach(function(l){l.addEventListener('click',function(e){var t=document.querySelector(this.getAttribute('href'));if(t){e.preventDefault();t.scrollIntoView({behavior:'smooth'})}document.getElementById('navLinks').classList.remove('open');document.getElementById('hamburger').classList.remove('open')})});
document.getElementById('bookingForm').addEventListener('submit',function(e){e.preventDefault();this.reset();var s=document.getElementById('bookingSuccess');s.style.display='block';setTimeout(function(){s.style.display='none'},5000)});
var obs=new IntersectionObserver(function(entries){entries.forEach(function(e){if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target)}})},{threshold:0.1});
document.querySelectorAll('.anim').forEach(function(el){obs.observe(el)});

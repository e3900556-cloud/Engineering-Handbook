(function(){
  var btn = document.querySelector('.menu-btn');
  var sb = document.querySelector('.sidebar');
  if(btn && sb){
    btn.addEventListener('click', function(){
      sb.classList.toggle('open');
      btn.textContent = sb.classList.contains('open') ? 'Close' : 'Contents';
    });
    sb.addEventListener('click', function(e){
      if(e.target.closest('a')) sb.classList.remove('open');
    });
  }
  // keyboard: left/right arrows move between chapters
  document.addEventListener('keydown', function(e){
    if(e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    var prev = document.querySelector('.pager a.prev');
    var next = document.querySelector('.pager a.next');
    if(e.key === 'ArrowLeft' && prev) location.href = prev.href;
    if(e.key === 'ArrowRight' && next) location.href = next.href;
  });
})();

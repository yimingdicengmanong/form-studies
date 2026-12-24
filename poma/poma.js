document.addEventListener('click',event=>{
 const btn=event.target.closest('[data-prev],[data-next]')
 if(!btn)return
 const slides=Array.from(btn.closest('[data-soda]').querySelectorAll('.taste'))
 const i=slides.findIndex(el=>!el.hidden)
 slides[i].hidden=true
 const next=slides[(i+(btn.hasAttribute('data-next')?1:-1)+slides.length)%slides.length]
 next.hidden=false
 next.querySelector(btn.hasAttribute('data-next')?'[data-next]':'[data-prev]').focus({preventScroll:true})
})

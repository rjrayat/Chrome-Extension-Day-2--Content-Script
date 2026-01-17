

setTimeout(()=>{
document.body.insertAdjacentHTML(
   'afterbegin',
   "<div style='background:green;padding:10px;font-size:16px;'>Hello, I am injected by Chrome Extension</div>" 
)
}, 2000)
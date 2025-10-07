const display = document.getElementById('display');
const buttons = document.querySelectorAll("button");
const radioBtns = document.querySelectorAll('input[name="theme"]');
const body = document.querySelector("body");

buttons.forEach((btn)=>{
  btn.onclick = () =>{
    if(btn.id == 'clear'){
      display.innerText = '';
    }else if(btn.id == 'delete'){
      const screen = display.textContent;
      const next = screen.slice(0, -1);
      display.textContent = next.length ? next: '0';
      if(display.textContent == '0'){
        setTimeout(()=>(display.textContent = ''), 2000);
      }
    }else if(display.innerText != '' && btn.id == 'equal'){
      display.textContent = eval(display.textContent);
      setTimeout(()=>(display.textContent = ''), 10000);
    }else if(display.innerText == '' && btn.id == 'equal'){
      display.textContent = 'Error'
      setTimeout(()=>(display.textContent = ''), 2000);
    }else{
      display.textContent += btn.id;
    }
  }
})

radioBtns.forEach((r)=>{
  r.addEventListener('change', (e)=>{
    const rbutton = e.target.value;
    body.setAttribute("theme", rbutton);
  })
})
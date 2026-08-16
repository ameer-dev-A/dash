 let btns = document.querySelectorAll('[data-time]')

    let curt = document.querySelectorAll('.curt');
    let prev = document.querySelectorAll('.prev');

    let data;
    fetch("data.json")
     .then(response => response.json())
     .then(json => {
        data = json;   
        
     btns.forEach((bt)=>{
      bt.addEventListener('click',()=>{
        let type = bt.dataset.time;
         btns.forEach((btn)=>{btn.classList.remove('active')})
         bt.classList.add('active')
      
        curt.forEach((cu,index)=>{
        cu.innerHTML = data[index].timeframes[type].current + "hrs"; 
      })
        prev.forEach((pr,index)=>{
        pr.innerHTML="Previous -"+ data[index].timeframes[type].previous + "hrs";
      })
     
      })
    })   

      });
      
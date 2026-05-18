window.addEventListener('scroll',function(){
    let nav=document.querySelector('.nav-box');
    if(window.scrollY>80){
        nav.style.background="#a81522";
    }else{
        nav.style.background="#c71c2c";
    }
})

let form=document.getElementById('msgForm');
let msgList=document.getElementById('msgList');
if(form){
    form.addEventListener('submit',function(e){
        e.preventDefault();
        let name=document.getElementById('username').value.trim();
        let content=document.getElementById('content').value.trim();
        if(!name||!content){
            alert('姓名与留言内容不可为空');
            return;
        }
        let now=new Date();
        let timeText=now.getFullYear()+"-"+(now.getMonth()+1)+"-"+now.getDate();
        let div=document.createElement('div');
        div.className='msg-item';
        div.innerHTML=`<strong>${name} ${timeText}</strong><p>${content}</p >`;
        msgList.prepend(div);
        form.reset();
        alert('留言发布成功');
    })
}
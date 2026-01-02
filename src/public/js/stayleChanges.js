//farsi
const stayleSelect = document.getElementById('styleSelect');
const stayleSelect2 = document.getElementById('styleSelect2');
const fontColor = document.getElementById('fontColor');
const fontColor2 = document.getElementById('fontColor2');
const textfarsis = document.getElementById('textfarsis');
const texenglishs = document.getElementById('texenglishs');



fontColor.addEventListener('input' , ()=>{
    textfarsis.style.color = fontColor.value;
} );

stayleSelect.addEventListener('change', ()=>{
    
    textfarsis.className = '';

    const select = stayleSelect.value;

    if(select != "texfarsi"){
        textfarsis.classList.add(select);
    }else{
        textfarsis.classList.add("texfarsi");
    }
    
});

//english




fontColor2.addEventListener('input' , ()=>{
    texenglishs.style.color = fontColor2.value;
} );

stayleSelect2.addEventListener('change', ()=>{
    
    texenglishs.className = '';

    const select2 = stayleSelect2.value;

    if(select2 != "texenglish"){
        texenglishs.classList.add(select2);
    }else{
        texenglishs.classList.add("texenglish");
    }
    
});
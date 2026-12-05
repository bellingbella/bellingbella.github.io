let titleOfHeader_animationFinishedState = true;
let titleOfHeader_namePointer = 0;
const name_list = ['BellingBella', 'HolmoRoman', 'MorusDei'];
const character_map = "qwertyuiopasdfghjklzxcvbnmQWERTYUIOPASDFGHJKLZXCVBNM1234567890!@#$%^&*()";


const titleOfHeader_DOM = document.querySelector('redirective-menu-item[t="t"]');
titleOfHeader_DOM.addEventListener('click', async (event) => {
    if (!titleOfHeader_animationFinishedState) return;
    titleOfHeader_animationFinishedState = false;

    let current_name = name_list[titleOfHeader_namePointer];

    titleOfHeader_DOM.innerText = '';
    for (let i = 0;i < current_name.length;i++) {
        titleOfHeader_DOM.innerText += current_name[i];
        titleOfHeader_DOM.innerText += "_";
        await realTimeSleep(100);
        titleOfHeader_DOM.innerText = titleOfHeader_DOM.innerText.replace('_', '');    
    }

    if (titleOfHeader_namePointer == name_list.length - 1) titleOfHeader_namePointer = 0;
    else titleOfHeader_namePointer++;

    titleOfHeader_animationFinishedState = true;
});

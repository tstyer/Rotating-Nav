// when fethcing elements and creating consts, it's good to declare the type of element it is:
const container = document.querySelector('.container');
const openButton = document.querySelector('#open');
const closeButton = document.querySelector('#close');
// the 'as' is used in typescript to define the type of element when writing consts
// you could write something like this, which says "these elements definately exist":
/*
const openBtn = document.getElementById('open')!;
const closeBtn = document.getElementById('close')!;
const container = document.querySelector('.container')!;
*/
openButton.addEventListener('click', () => {
    container.classList.add('show-nav');
});
closeButton.addEventListener('click', () => {
    container.classList.remove('show-nav');
});
export {};
//# sourceMappingURL=index.js.map
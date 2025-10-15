let list = document.querySelectorAll('.item');
let next = document.getElementById('next');
let prev = document.getElementById('prev');
let count = list.length;
let active = 0;

next.onclick = () => {
  list[active].classList.remove('active');
  active = active >= count - 1 ? 0 : active + 1;
  list[active].classList.add('active');
};

prev.onclick = () => {
  list[active].classList.remove('active');
  active = active <= 0 ? count - 1 : active - 1;
  list[active].classList.add('active');
};

const menuBtn = document.getElementById('menu-btn');
const sidebar = document.getElementById('sidebar');

menuBtn.addEventListener('click', () => {
  menuBtn.classList.toggle('active');
  sidebar.classList.toggle('active');
});

import { data } from "./data/mockdata.js";
import { carousel_data } from "./data/mockdata.js";
const container = document.getElementById("card-container");
const carousel = document.getElementById("carousel-cards");
const template = document.getElementById("card-template");
const video_ = document.getElementById('video');
const thumbnail = document.querySelector(".thumbnail")
const video_container = document.querySelector(".video-container")
data.forEach(({ title, price, img,rating,duration,discount,added_quantity,id }) => {
  const clone = document.importNode(template.content, true);
  const card = clone.querySelector(".card");
card.dataset.id = id;   
card.dataset.type = 'data'
  clone.querySelector(".card-title").textContent = title;
  clone.querySelector(".card-desc").textContent = `${price}`;
  clone.querySelector(".rate").textContent = rating;
  clone.querySelector(".time").textContent = duration;
  discount?clone.querySelector(".discount").textContent = `${discount}%`:clone.querySelector(".discount-background").style.display = "none";
  added_quantity<1?clone.querySelector(".minus-plus").style.display = "none":clone.querySelector(".plus").style.display = "none";
  if(added_quantity>0) clone.querySelector(".quantity").textContent = added_quantity;
  clone.querySelector('.plus').style.padding = "0 5px 0 0"; 
  clone.querySelector(".card-image").src = img;
  clone.querySelector(".card-image").alt = title;

  container.appendChild(clone);

});
carousel_data.forEach(({ title, price, img,rating,duration,discount,added_quantity ,id}) => {
  const clone = document.importNode(template.content, true);
  const card = clone.querySelector(".card");
  card.dataset.id = id;
  card.dataset.type = "carousel";
  clone.querySelector(".card-title").textContent = title;
  clone.querySelector(".card-desc").textContent = `${price}`;
  clone.querySelector(".rate").textContent = rating;
  clone.querySelector(".time").textContent = duration;
  discount?clone.querySelector(".discount").textContent = `${discount}%`:clone.querySelector(".discount-background").style.display = "none";
  added_quantity<1?clone.querySelector(".minus-plus").style.display = "none":clone.querySelector(".plus").style.display = "none";
  if(added_quantity>0) clone.querySelector(".quantity").textContent = added_quantity;
  // NOTE:
  // There’s an inconsistent horizontal padding in the Figma design between the same card used in two places:
  // - Home Kitchen cards → 15.5px
  // - Carousel cards → 18px when quantity = 0, 15.5px when quantity > 0
  // I’ve followed the exact values from Figma as provided, assuming the variations were intentional.
  if(added_quantity<1) clone.querySelector(".card-info").style.padding = "0 18px"

  clone.querySelector(".card-image").src = img;
  clone.querySelector(".card-image").alt = title;
  carousel.appendChild(clone);
 
  
});

const track = document.querySelector('#carousel-cards');
const prevBtn = document.querySelector('#back');
const nextBtn = document.querySelector('#next');


nextBtn.addEventListener('click', () => {
  const scrollAmount = 50.5+277;
  track.scrollBy({
    left: scrollAmount,
    behavior: 'smooth'
  });
});

prevBtn.addEventListener('click', () => {
  const scrollAmount = 277+50.5;
  track.scrollBy({
    left: -scrollAmount,
    behavior: 'smooth'
  });
});
function hidethumbnail(){
  if(!thumbnail.classList.contains("vis")){
    thumbnail.classList.add("vis")
  }
}

video_container.addEventListener('click',()=>{
  if(video_.paused){
    playbtn.classList.add('hide');
    hidethumbnail()
    video_.play()
  }else{
    playbtn.classList.remove('hide');
    video_.pause();
    
  }
})



function updateQuantity(id, delta, type) {
  const source = type === 'data' ? data : carousel_data;
  const item = source.find(item => item.id === id);

  if (!item) return;

  if (item.added_quantity === 0 && delta === -1) return 0;
  item.added_quantity += delta;
  return item.added_quantity;
}

function handleCardClick(e){
  if (e.target.classList.contains('minus') || e.target.classList.contains('plus-btn')) {
    const card = e.target.closest('.card');
    const id = Number(card.dataset.id);
    const type = card.dataset.type;
    const delta = e.target.classList.contains('plus-btn') ? 1 : -1;
    const updated_val = updateQuantity(id, delta, type);
    if(updated_val===1){
      card.querySelector(".minus-plus").style.display = "flex";
      card.querySelector(".plus").style.display = "none";
    }
    if(updated_val===0){
      card.querySelector(".minus-plus").style.display = "none";
      card.querySelector(".plus").style.display = "block";
    }
    if(updated_val>0)
    card.querySelector(".quantity").textContent = updated_val;
  }
}
document.getElementById('card-container').addEventListener('click', handleCardClick);
document.getElementById('carousel-cards').addEventListener('click', handleCardClick);

const requestDishBtn = document.getElementById('req-btns');
const modalOverlay = document.getElementById('modalOverlay');
const closeBtn = document.getElementById('closeBtn');
const dishRequestForm = document.getElementById('dishRequestForm');
const modal = document.querySelector('.modal');

function openModal() {
    modalOverlay.classList.add('active');
    document.body.style.overflowY = 'hidden'; 
    
    setTimeout(() => {
        document.getElementById('name-2').focus();
    }, 300);
}

// Close modal function
function closeModal() {
    modalOverlay.classList.remove('active');
    document.body.style.overflowY = 'auto'; // Restore scrolling
    document.body.style.overflowX = 'hidden';
    // Reset form
    dishRequestForm.reset();
}

requestDishBtn.addEventListener('click', openModal);
closeBtn.addEventListener('click', closeModal);

modalOverlay.addEventListener('click', function(e) {
    if (e.target === modalOverlay) {
        closeModal();
    }
});

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
        closeModal();
    }
});

dishRequestForm.addEventListener('submit', function(e) {
    e.preventDefault();
    closeModal();
});
document.getElementById("contact-form").addEventListener("submit", function (e) {
  e.preventDefault(); 
  e.target.reset();
  alert("Submitted! ✅")
});


const dropdown = document.querySelector(".dropdown-menu");
document.addEventListener('click',(e)=>{
  console.log(e.target.closest('#menu'))
  if(e.target.closest('#menu')){
    dropdown.style.display = "flex"
  }else{
    dropdown.style.display = "none"
  }
})
window.addEventListener('resize',()=>{
  const h = window.innerWidth;
  if(h>1100){
    dropdown.style.display = "none"
  }
})
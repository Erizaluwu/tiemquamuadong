'use strict';
// Thêm hoặc sửa sản phẩm trong danh sách này. Giá chưa được cung cấp nên không hiển thị giá.
const products = [
  {id:1,name:'Cẩm tú cầu xanh',category:'flowers',label:'Hoa kẽm nhung',image:'cam-tu-cau-xanh.jpg',short:'Sắc xanh dịu dàng, điểm xuyết nơ trắng.',description:'Bó cẩm tú cầu xanh với những cánh hoa mềm mại từ kẽm nhung, kết hợp lá xanh và nơ trắng. Một món quà nhỏ mang cảm giác nhẹ nhàng và trong trẻo.'},
  {id:2,name:'Móc khóa tuần lộc',category:'keychains',label:'Móc khóa',image:'moc-khoa-tuan-loc.jpg',short:'Chiếc tuần lộc bé xinh cho mùa lễ hội.',description:'Móc khóa hình tuần lộc với chiếc mũi đỏ nổi bật, thích hợp trang trí túi xách, balo hoặc làm quà tặng Giáng sinh.'},
  {id:3,name:'Chậu hoa sắc màu',category:'flowers',label:'Hoa kẽm nhung',image:'chau-hoa.jpg',short:'Những bông hoa pastel tô điểm góc nhỏ.',description:'Chậu hoa phối xanh, hồng và tím pastel. Một món đồ trang trí dễ thương cho bàn học, bàn làm việc hay góc nhỏ yêu thích.'},
  {id:4,name:'Vòng nguyệt quế mini',category:'decor',label:'Trang trí',image:'vong-mini.jpg',short:'Nơ đỏ rực rỡ trên nền xanh Giáng sinh.',description:'Vòng nguyệt quế kích thước nhỏ, phối màu xanh và đỏ truyền thống với nơ xinh xắn, phù hợp trang trí không gian mùa lễ hội.'},
  {id:5,name:'Vòng nguyệt quế Noel',category:'decor',label:'Trang trí',image:'vong-nguyet-que.jpg',short:'Sắc xanh ấm áp cùng chiếc nơ đỏ nổi bật.',description:'Vòng nguyệt quế kẽm nhung kết hợp các chi tiết đỏ, trắng và chiếc nơ ruy băng. Gợi không khí Giáng sinh cho cửa hoặc góc trang trí.'},
  {id:6,name:'Bó cẩm tú cầu tím',category:'flowers',label:'Hoa kẽm nhung',image:'bo-hoa-tim.jpg',short:'Sắc tím mộng mơ trong lớp giấy gói màu kem.',description:'Bó cẩm tú cầu tím với lá xanh, giấy gói kem và nơ hồng nhạt. Một lựa chọn đáng yêu dành tặng người thân hoặc bạn bè.'}
];
const grid=document.querySelector('#product-grid');
const count=document.querySelector('#product-count');
const dialog=document.querySelector('#product-dialog');
let lastTrigger=null;
function renderProducts(category='all'){
  const visible=products.filter(p=>category==='all'||p.category===category);
  grid.innerHTML=visible.map((p,i)=>`<article class="product-card" style="animation-delay:${i*45}ms"><button class="product-photo" type="button" data-id="${p.id}" aria-label="Xem ${p.name}"><img src="images/${p.image}" alt="${p.name}" loading="lazy" decoding="async"><span class="product-tag">${p.label}</span></button><div class="product-info"><h3>${p.name}</h3><p>${p.short}</p><button class="detail-button" type="button" data-id="${p.id}">Xem chi tiết <span aria-hidden="true">↗</span></button></div></article>`).join('');
  count.textContent=`${String(visible.length).padStart(2,'0')} sản phẩm`;
}
renderProducts();
document.querySelectorAll('.filter').forEach(button=>button.addEventListener('click',()=>{
  document.querySelectorAll('.filter').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));});
  renderProducts(button.dataset.category);
}));
grid.addEventListener('click',event=>{
  const trigger=event.target.closest('button[data-id]');if(!trigger)return;
  const product=products.find(p=>p.id===Number(trigger.dataset.id));if(!product)return;
  lastTrigger=trigger;
  const img=document.querySelector('#dialog-image');img.src=`images/${product.image}`;img.alt=product.name;
  document.querySelector('#dialog-title').textContent=product.name;
  document.querySelector('#dialog-category').textContent=product.label;
  document.querySelector('#dialog-description').textContent=product.description;
  dialog.showModal();
});
document.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}});
dialog.addEventListener('close',()=>{if(lastTrigger&&document.contains(lastTrigger))lastTrigger.focus({preventScroll:true});});
document.querySelector('#dialog-contact').addEventListener('click',()=>dialog.close());
const menu=document.querySelector('#menu');const toggle=document.querySelector('.menu-toggle');
function closeMenu(){menu.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Mở menu');}
toggle.addEventListener('click',()=>{const open=menu.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Đóng menu':'Mở menu');});
const navLinks=[...menu.querySelectorAll('a')];
function setActive(id){navLinks.forEach(a=>{const active=a.hash===`#${id}`;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});}
navLinks.forEach(a=>a.addEventListener('click',()=>{closeMenu();setActive(a.hash.slice(1));}));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
document.addEventListener('click',e=>{if(!e.target.closest('.nav-wrap'))closeMenu();});
const sections=[...document.querySelectorAll('main section[id]')];
let ticking=false;
function updateActive(){const pos=window.scrollY+document.querySelector('.header').offsetHeight+Math.min(180,window.innerHeight*.28);let current=sections[0];for(const section of sections){if(section.offsetTop<=pos)current=section;}if(window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-4)current=sections.at(-1);setActive(current.id);ticking=false;}
window.addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(updateActive);ticking=true;}},{passive:true});window.addEventListener('resize',()=>{if(window.innerWidth>720)closeMenu();updateActive();});updateActive();
// Tuyết nhẹ, không cản trở tương tác, có thể tắt bằng nút ở header.
const snow=document.querySelector('#snow');const snowToggle=document.querySelector('.snow-toggle');const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
const flakeCount=window.innerWidth<721?16:29;
for(let i=0;i<flakeCount;i++){const flake=document.createElement('span');flake.className='flake';flake.textContent=i%5===0?'❄':'•';flake.style.left=`${Math.random()*100}%`;flake.style.setProperty('--size',`${5+Math.random()*10}px`);flake.style.setProperty('--duration',`${10+Math.random()*12}s`);flake.style.setProperty('--delay',`-${Math.random()*22}s`);flake.style.setProperty('--drift',`${Math.random()*110-55}px`);snow.append(flake);}
let snowEnabled=!reducedMotion.matches;function applySnow(){snow.classList.toggle('paused',!snowEnabled);snowToggle.setAttribute('aria-pressed',String(snowEnabled));snowToggle.setAttribute('aria-label',snowEnabled?'Tắt hiệu ứng tuyết':'Bật hiệu ứng tuyết');}applySnow();snowToggle.addEventListener('click',()=>{snowEnabled=!snowEnabled;applySnow();});

const toast = document.getElementById('toast');
let toastTimer;
function showToast(message){
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>toast.classList.remove('show'),2300);
}
document.getElementById('searchInput').addEventListener('input', event => {
  const query = event.target.value.trim().toLowerCase();
  document.querySelectorAll('.searchable').forEach(item => {
    item.style.display = (!query || item.textContent.toLowerCase().includes(query)) ? '' : 'none';
  });
});
document.getElementById('notifyBtn').addEventListener('click',()=>showToast('You’re all caught up. Enjoy the day!'));
document.getElementById('filterBtn').addEventListener('click',()=>showToast('All dashboard categories are currently visible.'));
document.getElementById('detailsBtn').addEventListener('click',()=>showToast('Appointment: 7:00 PM · Oceanview Clinic'));
document.querySelectorAll('.service-card').forEach(card=>{
  card.addEventListener('click',()=>showToast(`${card.dataset.service} selected`));
});
document.querySelectorAll('.nav-item').forEach(item=>{
  item.addEventListener('click',()=>{
    document.querySelectorAll('.nav-item').forEach(nav=>nav.classList.remove('active'));
    item.classList.add('active');
    showToast(`${item.dataset.tab} tab selected`);
  });
});

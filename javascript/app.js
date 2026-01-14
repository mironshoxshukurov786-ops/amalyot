
const productCards = document.querySelectorAll('.bg-white.rounded-lg');


productCards.forEach(card => {
   
    const minusBtn = card.querySelector('.decrement-btn');
    const plusBtn = card.querySelector('.increment-btn');
    const quantityInput = card.querySelector('.quantity-input');
    const addToCartBtn = card.querySelector('.add-to-cart');
    const productName = card.querySelector('h3').textContent.trim();
    const productCode = card.querySelector('p.text-gray-500').textContent.trim();

    minusBtn.addEventListener('click', function() {
        let currentValue = parseInt(quantityInput.value);
        if (currentValue > 1) {
            quantityInput.value = currentValue - 1;
        }
    });

    
    plusBtn.addEventListener('click', function() {
        let currentValue = parseInt(quantityInput.value);
        quantityInput.value = currentValue + 1;
    });

    addToCartBtn.addEventListener('click', function() {
        const quantity = quantityInput.value;
        const priceText = card.querySelector('.text-2xl.font-bold').textContent;
        
        alert(`Savatga qo'shildi!\n\nKod: ${productCode}\nNomi: ${productName}\nMiqdor: ${quantity} dona\nNarx: ${priceText}`);
        
        console.log({
            kod: productCode,
            nom: productName,
            miqdor: quantity,
            narx: priceText
        });
    });
});







const menuBtn = document.getElementById('menu-open');
  const closeBtn = document.getElementById('menu-close');
  const mobileMenu = document.getElementById('mobile-menu');

  // Menyuni ochish
  menuBtn.addEventListener('click', () => {
    mobileMenu.classList.remove('translate-x-full');
    // Sahifa skrol bo'lib ketmasligi uchun
    document.body.style.overflow = 'hidden'; 
  });

  // Menyuni yopish
  closeBtn.addEventListener('click', () => {
    mobileMenu.classList.add('translate-x-full');
    document.body.style.overflow = 'auto';
  });

















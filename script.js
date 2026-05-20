// 1. ایلیمنٹس کو پکڑیں
const userContainer = document.getElementById('usersContainer');
const searchBar = document.getElementById('searchBar');

// 2. گلوبل ڈیٹا ویری ایبل
let users = [];

// 3. API سے ڈیٹا لانے کا فنکشن
async function getData() {
    try {
        let response = await fetch('https://jsonplaceholder.typicode.com/users');
        let data = await response.json();
        users = data; // ڈیٹا کو گلوبل ویری ایبل میں محفوظ کریں
        renderUsers(users); // پہلی بار تمام یوزرز دکھائیں
    } catch (error) {
        console.error("Error fetching data: ", error);
    }
}

// 4. اسکرین پر یوزرز دکھانے کا فنکشن
function renderUsers(usersList) {
    userContainer.innerHTML = ""; // پرانا ڈیٹا صاف کریں
    
    usersList.forEach(user => {
        const card = document.createElement('div');
        // کارڈ کی سٹائلنگ
        card.style.border = "1px solid #ccc";
        card.style.margin = "10px";
        card.style.padding = "10px";
        card.style.borderRadius = "8px";
        
        // نام اوپر اور پھر دیگر معلومات
        card.innerHTML = `
            <h3 style="margin: 0 0 10px 0;">${user.name}</h3>
            <p style="margin: 5px 0;">City: ${user.address.city}</p>
            <p style="margin: 5px 0;">Email: ${user.email}</p>
            <p style="margin: 5px 0;">Phone: ${user.phone}</p>
        `;
        
        userContainer.appendChild(card); // کارڈ کو کنٹینر میں شامل کریں
    });
}

// 5. سرچ فلٹر کا فنکشن
searchBar.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    
    // فلٹر کریں
    const filteredUsers = users.filter(user => 
        user.name.toLowerCase().includes(searchTerm)
    );
    
    renderUsers(filteredUsers); // صرف فلٹرڈ ڈیٹا دوبارہ دکھائیں
});

// ایپ شروع کریں
getData();
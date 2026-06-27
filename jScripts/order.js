// שינוי בהירות התמונה של העוגה
function cakeSelected(selectedCake) {
    let allCakes = document.getElementsByName('cakeType');
    
    for (let i = 0; i < allCakes.length; i++) {
        let image = document.getElementById('img-' + allCakes[i].value);
        image.style.opacity = 0.6;
    }

    document.getElementById('img-' + selectedCake).style.opacity = 1;
}
// שינוי בהירות התמונות של התוספות
function toppingSelected(toppingId) {
    let checkbox = document.getElementById(toppingId);
    let image    = document.getElementById('img-' + toppingId);

    if (checkbox.checked) {
        image.style.opacity = 1;
    } else {
        image.style.opacity = 0.6;
    }
}
// קביעת מצב זמינות הכפתור
function checkForm() {
    let name    = document.getElementById('customerName').value;
    let phone   = document.getElementById('phone').value;
    let address = document.getElementById('address').value;
    let button  = document.getElementById('submit');

    if (name.length >= 3 && phone.length === 10 && address.length >= 5) {
        button.removeAttribute('disabled');
    } else {
        button.setAttribute('disabled', 'disabled');
    }
}

function submitOrder() {
    let customerName = document.getElementById('customerName').value;
    let phone = document.getElementById('phone').value;
    let address = document.getElementById('address').value;
    let notes= document.getElementById('notes').value;

    if (phone === '') {
        phone = 'לא הוזן';
    }

    // מציאת העוגה שנבחרה
    let selectedCake = 'לא נבחרה עוגה';
    let cakeOptions  = document.getElementsByName('cakeType');

    for (let i = 0; i < cakeOptions.length; i++) {
        if (cakeOptions[i].checked) {
            selectedCake = cakeOptions[i].value;
        }
    }

    if (selectedCake === 'lemonPie') {
        selectedCake = 'פאי לימון';
    } else if (selectedCake === 'applePie') {
        selectedCake = 'פאי תפוחים';
    }

    // שרשור תוספות שנבחרו
    let toppingsText = '';

    if (document.getElementById('strawberry').checked) {
        if(toppingsText != ""){
            toppingsText+=", ";
        }
        toppingsText+="תותים";
    }

    if (document.getElementById('oreo').checked) {
        if(toppingsText != ""){
            toppingsText+=", ";
        }
        toppingsText+="אוראו";
    }

    if (document.getElementById('chocolateSyrup').checked) {
        if(toppingsText != ""){
            toppingsText+=", ";
        }
        toppingsText+="סירופ שוקולד";
    }

    if (document.getElementById('berries').checked) {
        if(toppingsText != ""){
            toppingsText+=", ";
        }
        toppingsText+="פירות יער";
    }

    if (document.getElementById('sprinkles').checked) {
        if(toppingsText != ""){
            toppingsText+=", ";
        }
        toppingsText+="פצפוצים";
    }

    // בניית סיכום
    let summaryHTML = '<strong>שם הלקוח:</strong> ' + customerName + '<br>' +
        '<strong>טלפון:</strong> ' + phone + '<br>' +
        '<strong>כתובת למשלוח:</strong> ' + address + '<br>' +
        '<strong>סוג העוגה:</strong> ' + selectedCake + '<br>' +
        '<strong>תוספות:</strong> ' + toppingsText;

    if (notes !== '') {
        summaryHTML = summaryHTML + '<br><strong>הערות להזמנה:</strong> ' + notes;
    }

    // הצגת המודל
    document.getElementById('modalText').innerHTML = summaryHTML;
    document.getElementById('orderModal').style.display = 'flex';
}
// סגירת חלונית המודל
function closeModal() {
    document.getElementById('orderModal').style.display = 'none';
}
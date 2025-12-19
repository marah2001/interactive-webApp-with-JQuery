$(document).ready(function() {
    let cartCount = 0;

    $('.add-to-cart-btn').on('click', function() {
        // 1. زيادة العداد
        cartCount++;
        $('#cart-count').text(cartCount);

        // 2. الحصول على بيانات المنتج
        let productName = $(this).data('name');
        let productPrice = $(this).data('price');

        // 3. تأثير بصري عند النقر
        $(this).text('✅ تمت الإضافة');
        $(this).css('background-color', '#606c38');
        
        // إعادة الزر لحالته بعد ثانية
        setTimeout(() => {
            $(this).text('أضيفي للسلة');
            $(this).css('background-color', '#7d5a50');
        }, 1000);

        // 4. رسالة بوب أب احترافية
        console.log("تمت إضافة " + productName + " بسعر " + productPrice);
        alert("رائع! تمت إضافة (" + productName + ") إلى سلتكِ بنجاح.");
    });
});
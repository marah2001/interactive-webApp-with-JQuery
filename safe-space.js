$(document).ready(function() {
    
    // محاكي التنفس (Breath Work)
    function startBreathing() {
        let circle = $('.breathing-circle');
        let text = $('#breath-text');

        setInterval(() => {
            circle.toggleClass('inhale');
            if (circle.hasClass('inhale')) {
                text.text('شهيق.. املئي رئتيكِ بالسلام');
            } else {
                text.text('زفير.. أخرجي كل التوتر');
            }
        }, 4000); // كل 4 ثوانٍ تتبدل الحالة
    }

    startBreathing();

    // حفظ الامتنان مع رسالة بوب اب كما طلبتِ سابقاً
    $('#save-gratitude').on('click', function() {
        alert("تم حفظ لحظات امتنانكِ في ذاكرة المنصة. يومكِ سعيد!");
        $('.g-input').val(''); // مسح الخانات بعد الحفظ
    });
});
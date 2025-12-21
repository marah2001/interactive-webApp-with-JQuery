$(document).ready(function () {

    // 1. التحكم في تشغيل الفيديو عند النقر
    $('.video-container').on('click', function () {
        const video = $(this).find('video')[0];
        const overlay = $(this).find('.overlay');

        if (video.paused) {
            video.play();
            overlay.fadeOut(200); // إخفاء علامة التشغيل بسلاسة
        } else {
            video.pause();
            overlay.fadeIn(200); // إظهارها عند الإيقاف
        }
    });

    // 2. تفعيل زر الإعجاب (تفاعل بصري فوري)
    $('.like-btn').on('click', function () {
        $(this).toggleClass('active');
        if ($(this).hasClass('active')) {
            $(this).text('❤ تم الإعجاب');
        } else {
            $(this).text('❤');
        }
    });

    // 3. تأثير ظهور البطاقات عند التمرير (Lazy Entrance)
    $('.card').css('opacity', 0);
    $('.card').each(function (i) {
        $(this).delay(200 * i).animate({ 'opacity': 1 }, 500);
    });

    // تشغيل الفيديوهات (الكود السابق يعمل هنا أيضاً)
    $('.video-container').on('click', function () {
        const video = $(this).find('video')[0];
        const overlay = $(this).find('.overlay');
        if (video.paused) { video.play(); overlay.fadeOut(200); }
        else { video.pause(); overlay.fadeIn(200); }
    });

    // ميزة إضافية: عند تمرير الماوس يبدأ الفيديو بصمت (مثل تيك توك)
    $('.card').hover(
        function () { $(this).find('video')[0].play(); },
        function () { $(this).find('video')[0].pause(); }
    );
// ميزة النقر على روابط الفوتر
$('.site-footer a, .footer-section span').on('click', function(e) {
    e.preventDefault(); // منع الرابط من الانتقال لصفحة أخرى لتجربة التنبيه
    
    // الحصول على نص العنصر الذي تم النقر عليه
    let buttonName = $(this).text();
    
    // إظهار رسالة التنبيه (Pop-up)
    alert("أهلاً بكِ.. أنتِ نقرتِ على زر: " + buttonName);
});

});
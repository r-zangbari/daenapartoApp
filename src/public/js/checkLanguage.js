
// تابع بررسی حرف فارسی و تغییر جهت نوشتن
function checkAndSetDirection(input) {
    // دریافت اولین کاراکتر
    const firstChar = input.value.charAt(0);

    // محدوده یونیکد حروف فارسی (0621 تا 06FF)
    const persianRegex = /^[\u0600-\u06FF]/;

    // بررسی اینکه آیا اولین کاراکتر حرف فارسی است
    if (persianRegex.test(firstChar)) {
        // تغییر جهت به راست‌نویس
        input.style.direction = "rtl";
    } else {
        // تغییر جهت به چپ‌نویس
        input.style.direction = "ltr";
    }
}

// اعمال تابع روی تمام فیلدهای فرم
function applyFunctionToFormFields() {
    const form = document.getElementById("myForm");

    // انتخاب تمام ورودی‌های فرم
    const inputs = form.querySelectorAll("input");

    // برای هر فیلد رویداد input را تنظیم می‌کنیم
    inputs.forEach(function(input) {
        input.addEventListener('input', function() {
            checkAndSetDirection(input);
        });
    });
}

// اجرای تابع به محض بارگذاری صفحه
window.onload = applyFunctionToFormFields;




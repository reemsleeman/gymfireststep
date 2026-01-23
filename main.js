/* 1. القائمة (Navbar) */
var menu = document.querySelector('#menu-icon');
var navbar = document.querySelector('.navbar');

if (menu && navbar) {
    menu.onclick = function() {
        menu.classList.toggle('bx-x');
        navbar.classList.toggle('active');
    };
    window.onscroll = function() {
        menu.classList.remove('bx-x');
        navbar.classList.remove('active');
    };
}

/* 2. تأثير الكتابة */
if (document.querySelector('.multiple')) {
    new Typed('.multiple', {
        strings: ['Be Stronger', 'Fitness', 'Fat lose', 'Weight lifting'],
        typeSpeed: 50,
        backSpeed: 60,
        loop: true
    });
}

/* 3. وظيفة الذكاء الاصطناعي (تم تبسيطها لتجنب الأخطاء) */
async function startAiAnalysis() {
    // 1.تعريف صندوق الرد أولاً
    var responseBox = document.getElementById('aiResponse');
    // 2. جلب القيم
    var firstName = document.getElementById('firstName').value;
    var age = document.getElementById('userAge').value;
    var weight = document.getElementById('userWeight').value;
    var height = document.getElementById('userHeight').value;
    var gender = document.getElementById('userGender').value;
    var userStory = document.getElementById('userGoalDescription').value;

    // 3.التحقق الذكي
    if (!firstName) { alert("Please enter your name!"); return; }
    if (!age || age < 10 || age > 90) { alert("Please enter a valid age (10-90)!"); return; }
    if (!weight || weight < 30) { alert("Please enter a valid weight!"); return; }
    if (!height || height < 100) { alert("Please enter a valid height!"); return; }
    if (!userStory) { alert("Please describe your fitness goal!"); return; }
    responseBox.style.display = "block";
    responseBox.innerHTML = "Consulting AI Coach... Please wait.";

    var KEY_API = "AIzaSyDfvopKm0vp8EzvHyROPqN2IpSYgrKHdCk"; 
    var api_url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" + KEY_API;
    // حساب كتلة الجسم (BMI) تلقائياً
    var bmi = (weight / ((height / 100) * (height / 100))).toFixed(1);
    // تعليمات المدرب (البرومبت)
    var promptText = 
    "GENDER: " + gender + ". (If female, Address the user using the feminine form. " +
    "User: " + firstName + 
    ", Gender: " + gender + ", Age: " + age + ", BMI: " + bmi + 
    ". Goal: " + userStory + ". Rules: 1. Reply STRICTLY in the same language as the Goal. " +
    "2. Provide 3 or 4 tailored tips based on their specific gender and BMI (moderate length)." +
    //"3. GENDER RULE: If gender is female, you MUST strictly use feminine Arabic forms (أنتِ، عليكي، بطلة) and never use masculine. " +
    "3. Analyze their BMI briefly." + 
    "4. End with a motivating sentence to join our gym." + 
    "5. VERY IMPORTANT: Use clear line breaks between tips and sections to make it easy to read." +
    "6. If the user's 'Goal' is not related to fitness, health, or gym, politely refuse to answer and ask them to stay on topic.";
    try {
        var response = await fetch(api_url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{ parts: [{ text: promptText }] }]
            })
        });

        var data = await response.json();

        if (data.error) {
            responseBox.innerHTML = "AI Error: " + data.error.message;
        } 
        else {
            // استخراج رد الذكاء الاصطناعي وعرضه
            var aiMessage = data.candidates[0].content.parts[0].text;
            responseBox.innerHTML = "<h3>Coach Advice:</h3>" + aiMessage;
            // إظهار زر التحميل بعد ظهور الرد
            var downloadBtn = document.getElementById('downloadPdf');
            downloadBtn.style.display = "inline-block";
            // وظيفة تحويل الرد إلى PDF عند الضغط على الزر
            downloadBtn.onclick = function() {
                // 1. جلب النص الذي ولّده الذكاء الاصطناعي
                var aiContent = document.getElementById('aiResponse').innerText;
                // 2. فتح نافذة صغيرة جديدة للطباعة
                var printWindow = window.open('', '', 'height=600,width=800');
                // 3. وضع النص داخلها مع تنسيق بسيط جداً وأسود
                printWindow.document.write('<html><head><title>My Fitness Plan</title>');
                printWindow.document.write('<style>body { font-family: Arial, sans-serif; direction: rtl; padding: 40px; color: black; white-space: pre-wrap; line-height: 1.6; font-size: 16px; } h1 { text-align: center; color: #ffcc00; border-bottom: 2px solid #333; padding-bottom: 10px; }</style>');
                printWindow.document.write('</head><body>');
                printWindow.document.write('<h1>My Training Plan</h1>');
                printWindow.document.write(aiContent); // وضع محتوى الرد هنا
                printWindow.document.write('</body></html>');
                // 4. أمر الطباعة (الذي يسمح لكِ باختيار Save as PDF)
                printWindow.document.close();
                printWindow.print();
            };
        }
    } catch (error) {
        responseBox.innerHTML = "Connection Error. Check VPN.";
    }
}

/* 4. الـ FAQ والأسئلة */
document.querySelectorAll('.faq-item').forEach(function(item) {
    var question = item.querySelector('.faq-question');
    if (question) {
        question.onclick = function() {
            item.classList.toggle('active');
        };
    }

});

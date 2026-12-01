
/* ==========================================
   BEFORE YOU POST
   INTERACTIVE WEBSITE ENGINE
   ========================================== */

document.addEventListener("DOMContentLoaded", function () {

    // ======================================
    // 1. GENERAL HELPERS
    // ======================================

    const $ = (selector) => document.querySelector(selector);
    const $$ = (selector) => document.querySelectorAll(selector);

    let toastTimer;

    function showToast(message) {
        const toast = $("#toast");
        if (!toast) return;

        toast.textContent = message;
        toast.classList.add("show");

        clearTimeout(toastTimer);

        toastTimer = setTimeout(() => {
            toast.classList.remove("show");
        }, 2800);
    }


    // ======================================
    // 2. MOBILE NAVIGATION
    // ======================================

    const menuToggle = $("#menuToggle");
    const navLinks = $("#navLinks");

    menuToggle.addEventListener("click", function () {
        navLinks.classList.toggle("open");
    });

    $$("#navLinks a").forEach(link => {
        link.addEventListener("click", function () {
            navLinks.classList.remove("open");
        });
    });


    // ======================================
    // 3. SCROLL PROGRESS
    // ======================================

    const scrollProgress = $("#scrollProgress");

    function updateScrollProgress() {
        const scrollTop = window.scrollY;
        const totalHeight =
            document.documentElement.scrollHeight - window.innerHeight;

        const progress =
            totalHeight > 0 ? (scrollTop / totalHeight) * 100 : 0;

        scrollProgress.style.width = progress + "%";
    }

    window.addEventListener("scroll", updateScrollProgress, {
        passive: true
    });

    updateScrollProgress();


    // ======================================
    // 4. REVEAL ANIMATIONS
    // ======================================

    const revealElements = $$(".reveal");

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            function (entries) {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        observer.unobserve(entry.target);
                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach(element => {
            observer.observe(element);
        });

    } else {
        revealElements.forEach(element => {
            element.classList.add("visible");
        });
    }


    // ======================================
    // 5. REAL LIFE SCENARIOS
    // ======================================

    const scenarios = [

        {
            tag: "التنمر الإلكتروني",
            emoji: "💬",
            title: "تعليق جارح على صورة زميلك",
            description:
                "نشرت إحدى زميلاتك صورة لها، وبدأ بعض الطلاب بكتابة تعليقات ساخرة ومؤذية عليها. ماذا ستفعل؟",

            options: [
                {
                    text: "أشاركهم التعليقات حتى أضحك معهم.",
                    correct: false,
                    explanation:
                        "المشاركة في السخرية تزيد الأذى، حتى لو كان الهدف مجرد المزاح. الكلمات الرقمية قد تؤثر في مشاعر الآخرين."
                },
                {
                    text: "أتجاهل الإساءة وأشجعها على طلب المساعدة، وأبلّغ عن التعليقات المؤذية.",
                    correct: true,
                    explanation:
                        "أحسنت! هذا تصرف مسؤول. لا تشارك في التنمر، وادعم الشخص المتضرر، واطلب مساعدة شخص بالغ موثوق عند الحاجة."
                },
                {
                    text: "أكتب تعليقاً أكثر قسوة للرد عليهم.",
                    correct: false,
                    explanation:
                        "الرد بالإساءة قد يزيد المشكلة. الأفضل عدم تصعيد الموقف، واستخدام أدوات الإبلاغ وطلب المساعدة."
                }
            ]
        },

        {
            tag: "الخصوصية الرقمية",
            emoji: "📸",
            title: "صورة لصديقك دون إذنه",
            description:
                "التقطت صورة جميلة لصديقك خلال نشاط مدرسي، وأردت نشرها على حسابك. ما التصرف الأفضل؟",

            options: [
                {
                    text: "أنشرها مباشرة لأنها صورة جميلة.",
                    correct: false,
                    explanation:
                        "جمال الصورة لا يعني امتلاك الحق في نشرها. يجب احترام خصوصية الآخرين والحصول على موافقتهم."
                },
                {
                    text: "أرسلها للجميع دون سؤاله.",
                    correct: false,
                    explanation:
                        "مشاركة الصورة مع الآخرين دون إذن قد تنتهك خصوصية صاحبها، حتى لو لم تنشرها على حساب عام."
                },
                {
                    text: "أستأذنه أولاً وأحترم قراره.",
                    correct: true,
                    explanation:
                        "رائع! احترام الخصوصية يبدأ بالاستئذان. ومن حق صاحب الصورة أن يوافق أو يرفض."
                }
            ]
        },

        {
            tag: "المعلومات المضللة",
            emoji: "📰",
            title: "خبر مثير ينتشر بسرعة",
            description:
                "وصلتك رسالة تتضمن خبراً مهماً عن المدرسة، وطلب منك أحد أصدقائك إعادة نشره بسرعة، لكنك لا تعرف مصدره.",

            options: [
                {
                    text: "أنشره فوراً حتى أكون أول من شاركه.",
                    correct: false,
                    explanation:
                        "السرعة ليست أهم من الدقة. نشر معلومة غير مؤكدة قد يسبب القلق وينشر معلومات خاطئة."
                },
                {
                    text: "أتحقق من المصدر وأسأل الجهة المعنية قبل المشاركة.",
                    correct: true,
                    explanation:
                        "إجابة ممتازة! التحقق من المصادر الرسمية والمعلومات قبل النشر من أهم مبادئ المواطنة الرقمية."
                },
                {
                    text: "أضيف معلومات من عندي حتى يصبح الخبر أكثر إثارة.",
                    correct: false,
                    explanation:
                        "إضافة معلومات غير مؤكدة تجعل الخبر أكثر تضليلاً. يجب عدم اختلاق المعلومات أو تغيير الحقائق."
                }
            ]
        },

        {
            tag: "المشاركة المجتمعية",
            emoji: "🌍",
            title: "فرصة لنشر الإيجابية",
            description:
                "شاهدت مبادرة طلابية تهدف إلى مساعدة المجتمع ونشر الوعي البيئي. كيف يمكنك المساهمة؟",

            options: [
                {
                    text: "أتجاهل المبادرة لأنها لا تخصني.",
                    correct: false,
                    explanation:
                        "قد تكون المشاركة المجتمعية فرصة لصنع أثر إيجابي، حتى بخطوة صغيرة مثل مشاركة معلومة مفيدة."
                },
                {
                    text: "أسخر من المشاركين في المبادرة.",
                    correct: false,
                    explanation:
                        "السخرية لا تبني مجتمعاً واعياً. من الأفضل احترام جهود الآخرين وتشجيع المبادرات المفيدة."
                },
                {
                    text: "أشارك المبادرة بطريقة مسؤولة وأشجع الآخرين على المشاركة.",
                    correct: true,
                    explanation:
                        "أحسنت! وسائل التواصل يمكن أن تكون أداة قوية للتعاون ونشر الوعي ودعم المبادرات المجتمعية."
                }
            ]
        }

    ];

    let currentScenario = 0;
    let scenarioAnswered = false;

    const scenarioTag = $("#scenarioTag");
    const scenarioEmoji = $("#scenarioEmoji");
    const scenarioTitle = $("#scenarioTitle");
    const scenarioDescription = $("#scenarioDescription");
    const scenarioOptions = $("#scenarioOptions");
    const scenarioFeedback = $("#scenarioFeedback");
    const nextScenario = $("#nextScenario");
    const scenarioCounter = $("#scenarioCounter");
    const scenarioProgress = $("#scenarioProgress");
    const scenarioDots = $("#scenarioDots");

    let scenarioPoints = 0;


    function renderScenario() {

        const scenario = scenarios[currentScenario];

        scenarioAnswered = false;

        scenarioTag.textContent = scenario.tag;
        scenarioEmoji.textContent = scenario.emoji;
        scenarioTitle.textContent = scenario.title;
        scenarioDescription.textContent = scenario.description;

        scenarioCounter.textContent =
            `الموقف ${currentScenario + 1} من ${scenarios.length}`;

        scenarioProgress.style.width =
            ((currentScenario + 1) / scenarios.length * 100) + "%";

        scenarioFeedback.hidden = true;

        nextScenario.disabled = true;

        nextScenario.textContent =
            currentScenario === scenarios.length - 1
                ? "عرض ملخص المواقف ✓"
                : "الموقف التالي ←";

        scenarioOptions.innerHTML = "";

        scenario.options.forEach((option, index) => {

            const button = document.createElement("button");

            button.className = "scenario-option";
            button.textContent =
                String.fromCharCode(65 + index) + " — " + option.text;

            button.addEventListener("click", function () {

                if (scenarioAnswered) return;

                scenarioAnswered = true;

                const buttons = $$(".scenario-option");

                buttons.forEach((item, i) => {

                    item.disabled = true;

                    if (scenario.options[i].correct) {
                        item.classList.add("correct");
                    }

                    if (i === index && !option.correct) {
                        item.classList.add("incorrect");
                    }

                });

                if (option.correct) {

                    scenarioPoints += 10;

                    $("#feedbackIcon").textContent = "✓";
                    $("#feedbackTitle").textContent = "قرار رائع! أحسنت.";
                    scenarioFeedback.style.background = "#4cc99b12";
                    $("#feedbackText").textContent = option.explanation;

                    showToast("أحسنت! +10 نقاط للوعي الرقمي");

                } else {

                    $("#feedbackIcon").textContent = "!";
                    $("#feedbackTitle").textContent = "لنراجع القرار معاً.";
                    scenarioFeedback.style.background = "#e4a44b12";
                    $("#feedbackText").textContent =
                        option.explanation +
                        " الإجابة الأفضل موضحة باللون الأخضر.";

                }

                scenarioFeedback.hidden = false;
                nextScenario.disabled = false;

            });

            scenarioOptions.appendChild(button);

        });

        scenarioDots.innerHTML = "";

        scenarios.forEach((item, index) => {

            const dot = document.createElement("span");

            dot.className =
                "scenario-dot" +
                (index === currentScenario ? " active" : "");

            scenarioDots.appendChild(dot);

        });

    }


    nextScenario.addEventListener("click", function () {

        if (!scenarioAnswered) return;

        if (currentScenario < scenarios.length - 1) {

            currentScenario++;

            renderScenario();

        } else {

            scenarioTitle.textContent = "لقد أكملت جميع المواقف! 🎉";

            scenarioDescription.textContent =
                "لقد تعرفت على مواقف مختلفة تتطلب التفكير والاحترام والمسؤولية. تذكر أن قراراتك الرقمية تصنع أثراً حقيقياً.";

            scenarioTag.textContent = "اكتملت التجربة";
            scenarioEmoji.textContent = "🏆";

            scenarioOptions.innerHTML = "";

            scenarioFeedback.hidden = false;
            $("#feedbackTitle").textContent = "أحسنت!";
            $("#feedbackText").textContent =
                "حصلت على " + scenarioPoints +
                " نقطة من المواقف. انتقل الآن لاختبار وعيك الرقمي.";

            $("#feedbackIcon").textContent = "✓";

            nextScenario.textContent = "اختبر وعيك الآن ↗";

            nextScenario.disabled = false;

            nextScenario.onclick = function () {
                document.querySelector("#quiz").scrollIntoView({
                    behavior: "smooth"
                });
            };

            scenarioProgress.style.width = "100%";

            scenarioCounter.textContent = "اكتملت المواقف الأربعة";

            scenarioDots.innerHTML = "";
            scenarios.forEach(() => {
                const dot = document.createElement("span");
                dot.className = "scenario-dot active";
                scenarioDots.appendChild(dot);
            });

        }

    });

    renderScenario();


    // ======================================
    // 6. DIGITAL AWARENESS QUIZ
    // ======================================

    const questions = [

        {
            icon: "🧠",
            question: "ما التصرف الصحيح عند مشاهدة تعليق يتضمن تنمراً إلكترونياً؟",
            answers: [
                "المشاركة في السخرية",
                "تجاهل الأذى ودعم المتضرر والإبلاغ عن الإساءة",
                "إعادة نشر التعليق"
            ],
            correct: 1,
            explanation:
                "دعم الشخص المتضرر والإبلاغ عن المحتوى المسيء يساعدان على الحد من التنمر الإلكتروني."
        },

        {
            icon: "🔒",
            question: "لماذا يجب الاستئذان قبل نشر صورة شخص آخر؟",
            answers: [
                "لأن ذلك يحمي خصوصيته ويحترم موافقته",
                "لأن الصور لا يمكن مشاركتها أبداً",
                "لأن النشر يحتاج إلى عدد كبير من المتابعين"
            ],
            correct: 0,
            explanation:
                "لكل شخص الحق في التحكم بصوره ومعلوماته الشخصية، والاستئذان أساس احترام الخصوصية."
        },

        {
            icon: "📰",
            question: "وصلتك معلومة غير مؤكدة، ماذا تفعل قبل مشاركتها؟",
            answers: [
                "أنشرها فوراً",
                "أغير عنوانها",
                "أتحقق من صحتها ومصدرها"
            ],
            correct: 2,
            explanation:
                "التحقق من المصادر الموثوقة يمنع انتشار الأخبار المضللة والمعلومات الخاطئة."
        },

        {
            icon: "💬",
            question: "ما أفضل طريقة للتعامل مع رأي يختلف عن رأيك؟",
            answers: [
                "إهانة صاحبه",
                "احترام الرأي ومناقشته بأدب",
                "نشر معلومات شخصية عن صاحبه"
            ],
            correct: 1,
            explanation:
                "الاختلاف طبيعي، والحوار المحترم يساعد على بناء مجتمع متقبل ومتعاون."
        },

        {
            icon: "🌍",
            question: "كيف يمكن لوسائل التواصل دعم المشاركة المجتمعية؟",
            answers: [
                "نشر المبادرات المفيدة والتطوعية",
                "نشر الشائعات",
                "السخرية من جهود الآخرين"
            ],
            correct: 0,
            explanation:
                "يمكن للمنصات الرقمية نشر المعرفة، والتعريف بالمبادرات، وتشجيع التعاون والمشاركة."
        },

        {
            icon: "🛡️",
            question: "ماذا يعني أن تكون مواطناً رقمياً مسؤولاً؟",
            answers: [
                "استخدام الإنترنت دون أي قواعد",
                "نشر كل ما يصل إليك",
                "احترام الآخرين وحماية الخصوصية والتفكير قبل النشر"
            ],
            correct: 2,
            explanation:
                "المواطنة الرقمية تعني استخدام التكنولوجيا بطريقة واعية وآمنة ومحترمة ومسؤولة."
        }

    ];

    let questionIndex = 0;
    let quizScore = 0;
    let questionAnswered = false;

    const questionIcon = $("#questionIcon");
    const questionText = $("#questionText");
    const quizAnswers = $("#quizAnswers");
    const quizNumber = $("#quizNumber");
    const quizProgress = $("#quizProgress");
    const quizScoreLabel = $("#quizScore");
    const quizExplanation = $("#quizExplanation");
    const nextQuestion = $("#nextQuestion");
    const quizResult = $("#quizResult");


    function renderQuestion() {

        const question = questions[questionIndex];

        questionAnswered = false;

        quizResult.hidden = true;

        questionIcon.textContent = question.icon;
        questionText.textContent = question.question;

        quizNumber.textContent =
            `السؤال ${questionIndex + 1} / ${questions.length}`;

        quizProgress.style.width =
            ((questionIndex + 1) / questions.length * 100) + "%";

        quizScoreLabel.textContent = "النقاط: " + quizScore;

        quizExplanation.hidden = true;

        nextQuestion.disabled = true;

        nextQuestion.textContent =
            questionIndex === questions.length - 1
                ? "عرض النتيجة 🏆"
                : "السؤال التالي ←";

        quizAnswers.innerHTML = "";

        question.answers.forEach((answer, index) => {

            const button = document.createElement("button");

            button.className = "quiz-answer";

            button.textContent =
                String.fromCharCode(65 + index) + " — " + answer;

            button.addEventListener("click", function () {

                if (questionAnswered) return;

                questionAnswered = true;

                const buttons = $$(".quiz-answer");

                buttons.forEach((item, i) => {

                    item.disabled = true;

                    if (i === question.correct) {
                        item.classList.add("correct");
                    }

                    if (i === index && index !== question.correct) {
                        item.classList.add("wrong");
                    }

                });

                if (index === question.correct) {

                    quizScore++;

                    $("#explanationTitle").textContent =
                        "✓ إجابة صحيحة!";

                    showToast("إجابة صحيحة! +1");

                } else {

                    $("#explanationTitle").textContent =
                        "الإجابة الصحيحة موضحة باللون الأخضر.";

                }

                $("#explanationText").textContent =
                    question.explanation;

                quizExplanation.hidden = false;

                quizScoreLabel.textContent =
                    "النقاط: " + quizScore;

                nextQuestion.disabled = false;

            });

            quizAnswers.appendChild(button);

        });

    }


    function showQuizResult() {

        $("#questionText").parentElement.hidden = true;
        quizAnswers.hidden = true;
        quizExplanation.hidden = true;
        $(".quiz-bottom").hidden = true;

        quizResult.hidden = false;

        $("#resultScore").textContent =
            quizScore + " / " + questions.length;

        let title = "";
        let message = "";

        if (quizScore === 6) {

            title = "ممتاز! أنت بطل الوعي الرقمي 🏆";

            message =
                "نتيجة رائعة! لديك فهم ممتاز للمسؤولية الرقمية. استمر في نشر الوعي والإيجابية.";

        } else if (quizScore >= 4) {

            title = "أحسنت! وعيك الرقمي جيد جداً 💜";

            message =
                "أنت على الطريق الصحيح. راجع التفسيرات وتعلم المزيد لتصبح أكثر وعياً ومسؤولية.";

        } else if (quizScore >= 2) {

            title = "بداية جيدة! 🌟";

            message =
                "لقد تعلمت بعض المبادئ المهمة. حاول مراجعة الرسائل التوعوية وتذكر التفكير قبل النشر.";

        } else {

            title = "رحلة الوعي تبدأ الآن! 💙";

            message =
                "لا بأس، الهدف من الاختبار هو التعلم. اقرأ التفسيرات وأعد المحاولة لاكتساب المزيد من المعرفة.";

        }

        $("#resultTitle").textContent = title;
        $("#resultMessage").textContent = message;

        showToast("اكتمل الاختبار بنجاح!");

    }


    nextQuestion.addEventListener("click", function () {

        if (!questionAnswered) return;

        if (questionIndex < questions.length - 1) {

            questionIndex++;

            renderQuestion();

        } else {

            showQuizResult();

        }

    });


    $("#restartQuiz").addEventListener("click", function () {

        questionIndex = 0;
        quizScore = 0;

        $("#questionText").parentElement.hidden = false;
        quizAnswers.hidden = false;
        $(".quiz-bottom").hidden = false;

        renderQuestion();

        document.querySelector("#quiz").scrollIntoView({
            behavior: "smooth"
        });

    });

    renderQuestion();


    // ======================================
    // 7. POSITIVE CHALLENGES
    // ======================================

    let challengeScore = 0;
    let completedChallenges = 0;

    const challengeCards = $$(".challenge-card");
    const challengeScoreLabel = $("#challengeScore");

    challengeCards.forEach(card => {

        const button = card.querySelector(".challenge-button");

        button.addEventListener("click", function () {

            if (card.classList.contains("completed")) {
                return;
            }

            const points = Number(card.dataset.points);

            challengeScore += points;
            completedChallenges++;

            card.classList.add("completed");

            button.textContent = "✓ تم إنجاز التحدي";
            button.disabled = true;

            challengeScoreLabel.textContent = challengeScore;

            showToast("رائع! حصلت على +" + points + " نقطة إيجابية");

            if (completedChallenges === challengeCards.length) {

                $("#challengeCompletion").hidden = false;

                showToast("🎉 أكملت جميع التحديات!");

            }

        });

    });


    // ======================================
    // 8. DIGITAL PLEDGE
    // ======================================

    const pledgeForm = $("#pledgeForm");

    let pledgeName = "";
    let pledgeDate = "";

    pledgeForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = $("#studentName").value.trim();
        const agreement = $("#pledgeAgree").checked;

        if (!name) {
            showToast("يرجى كتابة الاسم أولاً.");
            return;
        }

        if (!agreement) {
            showToast("يرجى الموافقة على التعهد.");
            return;
        }

        pledgeName = name;

        pledgeDate = new Date().toLocaleDateString("ar-LB", {
            year: "numeric",
            month: "long",
            day: "numeric"
        });

        $("#pledgeGreeting").textContent =
            "الطالب/ة " + pledgeName +
            "، نشكرك على اختيارك أن تكون صوتاً إيجابياً ومسؤولاً في العالم الرقمي.";

        $("#pledgeSuccess").hidden = false;

        pledgeForm.hidden = true;

        showToast("تم تأكيد تعهدك الرقمي بنجاح 💜");

        $("#pledgeSuccess").scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    });


    // ======================================
    // 9. DOWNLOAD PLEDGE CERTIFICATE
    // ======================================

    $("#downloadPledge").addEventListener("click", function () {

        if (!pledgeName) {
            showToast("يرجى تقديم التعهد أولاً.");
            return;
        }

        const certificateWindow = window.open("", "_blank");

        if (!certificateWindow) {
            showToast("يرجى السماح بفتح نافذة الشهادة من المتصفح.");
            return;
        }

        const certificateHTML = `
        <!DOCTYPE html>
        <html lang="ar" dir="rtl">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>شهادة التعهد الرقمي</title>

            <link rel="preconnect" href="https://fonts.googleapis.com">
            <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
            <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;700;800;900&display=swap" rel="stylesheet">

            <style>

                * {
                    box-sizing: border-box;
                }

                body {
                    margin: 0;
                    padding: 35px;
                    min-height: 100vh;
                    display: grid;
                    place-items: center;
                    background: #080b1c;
                    font-family: Cairo, sans-serif;
                    color: #f8f5ff;
                }

                .certificate {
                    width: 100%;
                    max-width: 900px;
                    min-height: 570px;
                    padding: 55px;
                    text-align: center;
                    position: relative;
                    overflow: hidden;
                    background: linear-gradient(145deg, #172247, #0c122a);
                    border: 3px solid #9e78ff;
                    outline: 1px solid #9e78ff;
                    outline-offset: 9px;
                    border-radius: 10px;
                    box-shadow: 0 20px 80px #0008;
                }

                .certificate::before {
                    content: "✦";
                    position: absolute;
                    font-size: 240px;
                    top: 90px;
                    right: 30px;
                    color: #a77cff;
                    opacity: .06;
                }

                .logo {
                    color: #c9adff;
                    font-size: 15px;
                    font-weight: 800;
                    letter-spacing: 2px;
                }

                h1 {
                    font-size: 42px;
                    margin: 45px 0 10px;
                }

                .subtitle {
                    color: #b99cff;
                    font-size: 13px;
                    letter-spacing: 2px;
                }

                .description {
                    color: #c6cce3;
                    font-size: 15px;
                    line-height: 2.2;
                    margin: 30px auto;
                    max-width: 620px;
                }

                .student {
                    color: #d2b6ff;
                    font-size: 30px;
                    font-weight: 900;
                    margin: 20px 0;
                }

                .commitment {
                    color: #d6d9eb;
                    font-size: 14px;
                    line-height: 2;
                }

                .date {
                    margin-top: 35px;
                    color: #a5b0d0;
                    font-size: 12px;
                }

                .seal {
                    margin: 30px auto 0;
                    width: 65px;
                    height: 65px;
                    display: grid;
                    place-items: center;
                    border-radius: 50%;
                    border: 2px solid #9c78ff;
                    color: #c5a5ff;
                    font-size: 28px;
                }

                .print-button {
                    display: block;
                    margin: 30px auto;
                    border: 0;
                    border-radius: 10px;
                    background: #8e68ff;
                    color: white;
                    padding: 13px 25px;
                    font-family: inherit;
                    font-weight: bold;
                    cursor: pointer;
                }

                @media print {

                    body {
                        padding: 0;
                        background: white;
                    }

                    .certificate {
                        max-width: none;
                        width: 100%;
                        min-height: 95vh;
                        print-color-adjust: exact;
                        -webkit-print-color-adjust: exact;
                    }

                    .print-button {
                        display: none;
                    }

                }

                @media (max-width: 600px) {

                    body {
                        padding: 15px;
                    }

                    .certificate {
                        padding: 25px 15px;
                    }

                    h1 {
                        font-size: 30px;
                    }

                    .student {
                        font-size: 22px;
                    }

                }

            </style>
        </head>

        <body>

            <div>

                <div class="certificate">

                    <div class="logo">
                        ✦ BEFORE YOU POST ✦
                    </div>

                    <h1>شهادة التعهد الرقمي</h1>

                    <div class="subtitle">
                        DIGITAL RESPONSIBILITY CERTIFICATE
                    </div>

                    <p class="description">
                        تشهد هذه الوثيقة بأن
                    </p>

                    <div class="student">
                        ${escapeHTML(pledgeName)}
                    </div>

                    <p class="commitment">
                        قدّم تعهده بأن يكون مستخدماً واعياً ومسؤولاً لوسائل التواصل الاجتماعي،
                        وأن يحترم الآخرين ويحافظ على الخصوصية،
                        ويفكر قبل النشر، ويساهم في نشر الإيجابية والوعي.
                    </p>

                    <div class="date">
                        تاريخ التعهد: ${pledgeDate}
                    </div>

                    <div class="seal">✓</div>

                </div>

                <button class="print-button" onclick="window.print()">
                    طباعة / حفظ بصيغة PDF
                </button>

            </div>

        </body>
        </html>
        `;

        certificateWindow.document.open();
        certificateWindow.document.write(certificateHTML);
        certificateWindow.document.close();

        showToast("تم تجهيز شهادة التعهد!");

    });


    function escapeHTML(value) {

        return String(value).replace(/[&<>"']/g, function (character) {

            const entities = {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            };

            return entities[character];

        });

    }


    // ======================================
    // 10. WELCOME MESSAGE
    // ======================================

    console.log(
        "%c BEFORE YOU POST ",
        "background:#825cff;color:white;font-size:20px;padding:10px;border-radius:8px;font-weight:bold;"
    );

    console.log(
        "فكّر بالكلمة، فقد تصنع فرقاً. 💜"
    );

});

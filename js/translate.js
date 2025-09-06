
//-----------------------------------change lang------------------------------------------

class Translate {
    constructor() {
        this.currentLang = "EN";
        this.translate("EN");

        document.getElementById("chang-lang").addEventListener("click", () => {
            this.translate();
        });


    }
    translate(language) {

        const button = document.getElementById("chang-lang");
        const home = document.getElementById("home");
        const about = document.getElementById("about");
        const skills = document.getElementById("skills");
        const projects = document.getElementById("projects");
        const contact = document.getElementById("contact");
        const header = document.getElementById("header");
        const title = document.getElementById("title");
        const p = document.getElementById("p");
        const btn = document.getElementById("btn");
        const btn_no_bg = document.getElementById("btn_no_bg");
        const myname = document.getElementById("myname");
        const pp = document.getElementById("pp");

        const Technical = document.getElementById("Technical");
        const s1 = document.getElementById("s1");
        const sk2 = document.getElementById("sk2");
        const sk3 = document.getElementById("sk3");
        const sk4 = document.getElementById("sk4");
        const sk5 = document.getElementById("sk5");
        const soft = document.getElementById("soft");
        const sak1 = document.getElementById("sak1");
        const sak2 = document.getElementById("sak2");
        const sak3 = document.getElementById("sak3");
        const sak4 = document.getElementById("sak4");
        const sak5 = document.getElementById("sak5");

        const App = document.getElementById("App");
        const ppp = document.getElementById("ppp");
        const Dashboard = document.getElementById("Dashboard");
        const ppp2 = document.getElementById("ppp2");
        const App2 = document.getElementById("App2");
        const ppp3 = document.getElementById("ppp3");
        const Dashboard2 = document.getElementById("Dashboard2");
        const ppp4 = document.getElementById("ppp4");
        const App3 = document.getElementById("App3");
        const ppp5 = document.getElementById("ppp5");


        const Information = document.getElementById("Information");
        const Phone = document.getElementById("Phone");
        const Email = document.getElementById("Email");
        const Address = document.getElementById("Address");
        const follow = document.getElementById("follow");
        const fullname = document.getElementById("fullname");
        const em = document.getElementById("em");
        const mobile = document.getElementById("mobile");
        const subject = document.getElementById("subject");
        const textarea = document.getElementById("textarea");
        const send = document.getElementById("send");



        const dann = document.getElementById("dann");
        const dann2 = document.getElementById("dann2");
        const dann3 = document.getElementById("dann3");
        const dann4 = document.getElementById("dann4");




        if (this.currentLang === "en") {
            home.innerHTML = "الصفحة الرئيسية";
            about.innerHTML = "نبذة عني";
            skills.innerHTML = "المهارات";
            projects.innerHTML = "المشاريع";
            contact.innerHTML = "التواصل";


            title.innerHTML = "الدانه العبدالحي";
            p.innerHTML = "شغوفة بابتكار تجارب رقمية متكاملة تجمع بين الإبداع والبساطة، وتهدف إلى تقديم حلول عملية وذات أثر حقيقي تضيف قيمة إلى حياة المستخدم";
            btn.innerHTML = "شاهد اعمالي";
            btn_no_bg.innerHTML = "تحميل السيرة الذاتية";

            myname.innerHTML = "انا الدانه العبدالحي";
            pp.innerHTML = "خريجة نظم معلومات حاسوبية من جامعة الملك فيصل، شغوفة بتصميم واجهات وتجارب المستخدم وتطوير واجهات أمامية جذابة تركز على البساطة وسهولة الاستخدام، ولدي اهتمام بتحليل البيانات مما يدعم قدرتي على ابتكار حلول رقمية تجمع بين الإبداع والفاعلية ";

            Technical.innerHTML = "المهارات التقنية :";
            s1.innerHTML = "تصميم الواجهات";
            sk2.innerHTML = "تحليل البيانات";
            sk3.innerHTML = "تطوير الواجهات ";
            sk4.innerHTML = "تصميم قواعد البيانات";
            sk5.innerHTML = "تحليل الانظمة";
            soft.innerHTML = "المهارات الناعمة :";
            sak1.innerHTML = "إدارة الوقت";
            sak2.innerHTML = "اتخاذ القرار";
            sak3.innerHTML = "التواصل";
            sak4.innerHTML = "حل المشكلات";
            sak5.innerHTML = "العمل الجماعي";


            App.innerHTML = "تطبيق الرعاية الطبية";
            ppp.innerHTML = "صممتُ واجهات المستخدم لتطبيق الرعاية الطبية حيث يُقدم خدمات للمستخدمين، مثل حجز المواعيد الطبية، وإدارة حالاتهم الصحية كمرضى السكري، وتقديم الاستشارات الطبية. ركزتُ على سهولة الوصول، والتصميم الجيد، وتجربة مستخدم سلسة باستخدام Figma.";
            Dashboard.innerHTML = "تحليل البيانات";
            ppp2.innerHTML = "قمتُ بتحليل العوامل المؤثرة على متوسط ​​رواتب الوظائف المرتبطة بالذكاء الاصطناعي. استخدمتُ أولاً بيانات من Kaggle. ثم قمتُ بتنقية البيانات وتحليلها باستخدام Excel، ثم عرضتُ النتائج على لوحة معلومات تفاعلية في Power BI.";
            App2.innerHTML = "تصميم تطبيق";
            ppp3.innerHTML = "• تطبيق مصمم لتوفير فرص التدريب المتاحة وربط الطلاب بمنظمات التدريب.<br>• يركز على تصميم تجربة المستخدم وواجهة المستخدم لإنشاء تجربة مستخدم بديهية وجذابة.<br> • تم تصميمه وإنشاء النموذج الأولي له باستخدام Figma، وتطبيق أفضل الممارسات في تصميم الواجهة والتفاعل مع المستخدم.";
            Dashboard2.innerHTML = "تحليل البيانات";
            ppp4.innerHTML = "قمتُ بتحليل بيانات مؤتمر تقني استخدمت أولاً بيانات من Chat GPT. ثم قمتُ بتنقية البيانات وتحليلها باستخدام Excel، ثم عرضتُ النتائج على لوحة معلومات تفاعلية في Power BI";
            App3.innerHTML = "تطوير التطبيقات";
            ppp5.innerHTML = "طوّرتُ عدة واجهات، منها تطبيق للتبرعات، وتطبيق للمهام اليومية، وتطبيق أذكار. استخدمتُ إطار عمل Flutter ولغة برمجة Dart للتطوير.";


            Information.innerHTML = "معلومات التواصل :";
            Phone.innerHTML = "الهاتف";
            Email.innerHTML = "البريد الإلكتروني";
            Address.innerHTML = "العنوان";
            follow.innerHTML = "تابعني :";
            fullname.setAttribute("placeholder", "الاسم الكامل");
            em.setAttribute("placeholder", "البريد الإلكتروني");
            mobile.setAttribute("placeholder", "رقم الهاتف");
            subject.setAttribute("placeholder", "الموضوع");
            textarea.setAttribute("placeholder", "رسالتك");
            send.innerHTML = "ارسال الرسالة";


            dann.innerHTML = '<span>عني</span> أنا';
            dann2.innerHTML = '<span>مهاراتي</span>';
            dann3.innerHTML = '<span>مشاريعي</span>';
            dann4.innerHTML = 'تواصل<span> معي</span>';



            button.innerHTML = '<i class="fa-solid fa-language"></i> English';
            this.currentLang = "ar";

            document.documentElement.setAttribute("dir", "rtl");
            document.documentElement.setAttribute("lang", "ar");

        } else {
            home.innerHTML = "Home";
            about.innerHTML = "About";
            skills.innerHTML = "skills";
            projects.innerHTML = "projects";
            contact.innerHTML = "contact";
            header.innerHTML = "Aldanah";
            title.innerHTML = "Aldanah Albdualhay";
            p.innerHTML = "I passionate about creating integrated digital experiences that combine creativity and simplicity, aiming to provide practical and impactful solutions that add value to users' lives.";
            btn.innerHTML = "View My Work";
            btn_no_bg.innerHTML = "Download CV";

            myname.innerHTML = "I'm Aldanah Albdualhay";
            pp.innerHTML = "A Computer Information Systems graduate from King Faisal University, I am passionate about designing user interfaces and experiences, developing attractive front-end interfaces that focus on simplicity and ease of use. I also have an interest in data analysis, which supports my ability to create digital solutions that combine creativity and effectiveness.";

            Technical.innerHTML = "Technical Skills :";
            s1.innerHTML = "Design UI-UX";
            sk2.innerHTML = "Data Analysis";
            sk3.innerHTML = "Front - End";
            sk4.innerHTML = "Database Design";
            sk5.innerHTML = "Systems Analysis";
            soft.innerHTML = "Soft Skills";
            sak1.innerHTML = "Time management";
            sak2.innerHTML = "Making decision";
            sak3.innerHTML = "Communication";
            sak4.innerHTML = "Problem Solving";
            sak5.innerHTML = "Teamwork";


            App.innerHTML = "Medical Care App";
            ppp.innerHTML = "I designed user interfaces for a healthcare mobile app that offers services to users such as  booking medical appointments, managing their health conditions as a diabetic, and providing  medical consultations. I focused on accessibility, good design, and a seamless user experience  using Figma.";
            Dashboard.innerHTML = "Data Analysis";
            ppp2.innerHTML = "I analyzed the factors affecting average salaries for AI-related jobs. I first used data from Kaggle. I then cleaned and analyzed the data using Excel, and then presented the results in an  interactive dashboard in Power BI.";
            App2.innerHTML = "App Design";
            ppp3.innerHTML = "• An application designed to provide available internship opportunities and connect students with training organizations.<br>• Focused on UX/UI design to create an intuitive and engaging user experience.<br> • Designed and prototyped using Figma, applying best practices in interface design and user  interaction.";
            Dashboard2.innerHTML = "Data Analysis";
            ppp4.innerHTML = "I analyzed data from a tech conference using Chat GPT. I then cleaned and analyzed the data using Excel, and then presented the results on an interactive dashboard in Power BI.";
            App3.innerHTML = "Application Development";
            ppp5.innerHTML = "I developed several interfaces, including a donation app, a daily tasks app, and a athkar app. I used the Flutter framework and the Dart programming language for development";


            Information.innerHTML = "Contact Information :";
            Phone.innerHTML = "Phone";
            Email.innerHTML = "Email";
            Address.innerHTML = "Address";
            follow.innerHTML = "Follow Me :";
            fullname.setAttribute("placeholder", "Full Name");
            em.setAttribute("placeholder", "Email");
            mobile.setAttribute("placeholder", "Mobile Number");
            subject.setAttribute("placeholder", "Subjec");
            textarea.setAttribute("placeholder", "Your Message");
            send.innerHTML = "Send Message";


            dann.innerHTML = '<span>About</span> Me';
            dann2.innerHTML = ' My<span> Skills</span>';
            dann3.innerHTML = 'My <span>Projects</span>';
            dann4.innerHTML = 'Contact<span> Me</span>';


            button.innerHTML = '<i class="fa-solid fa-language"></i> العربية';
            this.currentLang = "en";

            document.documentElement.setAttribute("dir", "ltr");
            document.documentElement.setAttribute("lang", "en");
        }

    }
}
onload = new Translate();

//-----------------------------------end change lang------------------------------------------
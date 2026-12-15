let intro = document.querySelector(".intro")
let startBtn = document.querySelector(".start")
let questionContainer = document.querySelector(".questionContainer")
let vaziyatP = document.querySelector(".vaziyatP")
let questionP = document.querySelector(".questionP")
let answer1 = document.querySelector(".answer1")
let answer2 = document.querySelector(".answer2")
let final = document.querySelector(".final")
let vaziyatP2 = document.querySelector(".vaziyatP2")
let questionP2 = document.querySelector(".questionP2")
let finalBtn1 = document.querySelector(".finalBtn1")
let finalBtn2 = document.querySelector(".finalBtn2")
let finalBtn3 = document.querySelector(".finalBtn3")
let verdict = document.querySelector(".verdict")
let hokm1 = document.querySelector(".hokm1")
let finalImg = document.querySelector(".finalImg")
let hokm2 = document.querySelector(".hokm2")

let counter = 0

let createAnswer = function(){

    // intro
    if (counter == 0){ 
        intro.style.display = "none"
        questionContainer.style.display = "flex"
        vaziyatP.innerHTML = `سوال 1 از 10`
        questionP.innerHTML = "آیا قبول دارید که اخیرا تغییراتی کردید؟"
        answer1.innerHTML = "بله تغییراتی کردم."
        answer2.innerHTML = "خیر تغییری نکردم."
    }

    // questionContainer
    if (counter == 1){ 
        vaziyatP.innerHTML = `سوال 2 از 10`
        questionP.innerHTML = "آیا جدیدا بی ادبی هایتان زیاد شده؟"
        answer1.innerHTML = "بله زیاد دارم گوه میخورم."
        answer2.innerHTML = "خیر ادبم همین بود."
    }
    if (counter == 2){ 
        vaziyatP.innerHTML = `سوال 3 از 10`
        questionP.innerHTML = "آیا جمله (سالی یک سریال) متعلق به شماست؟"
        answer1.innerHTML = "بله خودم گفتم."
        answer2.innerHTML = "خیر نگفتم."
    }
    if (counter == 3){ 
        vaziyatP.innerHTML = `سوال 4 از 10`
        questionP.innerHTML = "آیا سریال جدیدی را شروع کرده اید که حتی نمیتوانید اسمش را بگویید؟"
        answer1.innerHTML = "بله خریت به سراغم آمده."
        answer2.innerHTML = "خیر من چیزی ندیدم. (پیام سازنده1: آها)"
    }
    if (counter == 4){ 
        vaziyatP.innerHTML = `سوال 5 از 10`
        questionP.innerHTML = "آیا اخیرا به خاطر علاقه به فرد خاصی دچار اختلال در خواب شدید؟"
        answer1.innerHTML = "بله عشق کورم کرده."
        answer2.innerHTML = "خیر فقط برای کمک بود."
    }
    if (counter == 5){ 
        vaziyatP.innerHTML = `سوال 6 از 10`
        questionP.innerHTML = "آیا خودتان را با کلماتی مانند (فقط برای کمک، محرم اسرار، رازدار) گول میزنید؟"
        answer1.innerHTML = "بله دارم خودم رو گول میزنم."
        answer2.innerHTML = "خیر قبول ندارم."
    }
    if (counter == 6){ 
        vaziyatP.innerHTML = `سوال 7 از 10`
        questionP.innerHTML = "اخیرا در ویسی گفتید که (همدل) فردی هستید. منظورتان از همدل بودن چه بود؟"
        answer1.innerHTML = "عاشق شدم و هوش از سرم پریده."
        answer2.innerHTML = "چنین چیزی نگفتم. (پیام سازنده2: کص نگو بالایی رو بزن.)"
    }
    if (counter == 7){ 
        vaziyatP.innerHTML = `سوال 8 از 10`
        questionP.innerHTML = "آیا ایشون فردی هستند که بخاطرشان رفیق 4-5 ساله تان را کیر کرده و هولیت خود را به اوج رساندید؟"
        answer1.innerHTML = "بله خودش هست."
        answer2.innerHTML = "خیر فرد دیگریست."
    }
    if (counter == 8){ 
        vaziyatP.innerHTML = `سوال 9 از 10`
        questionP.innerHTML = "آیا احساسات فرد مذکور برایتان مهم است؟"
        answer1.innerHTML = "صد در صد."
        answer2.innerHTML = "خیر به تخمم هم نیست. (پیام سازنده3: گوه نخور)"
    }
    // final
    if (counter == 9){ 
        questionContainer.style.display = "none"
        final.style.display = "flex"
        vaziyatP2.innerHTML = `سوال 10 از 10`
        questionP2.innerHTML = "آیا اعتراف می کنید که عشق کورتان کرده؟"
        finalBtn1.innerHTML = "بله کصخل شدم."
        finalBtn2.innerHTML = "هنوز مطمن نیستم."
        finalBtn3.innerHTML = "خیر تماما رد میکنم. (تماما کص میگم.)"
    }

    counter++
}

startBtn.addEventListener("click", createAnswer)
answer1.addEventListener("click", createAnswer)
answer2.addEventListener("click", createAnswer)

finalBtn1.addEventListener("click", () => {
    final.style.display = "none"
    verdict.classList.add("ghabol")
    hokm1.innerHTML = "مجرم اعتراف کرد!!!"
    finalImg.setAttribute("src", "images/ghabol1.jpg")
    hokm2.innerHTML = "جناب آقای صدرا پورکلهر، بابت این اعتراف فرخنده به شما تبریک می گوییم. ایشالا جمعه های بیشتری را با ایشون تجربه کرده و شنبه ای در کار نباشد. منتظر شیرینی های شما هستیم."
})


finalBtn2.addEventListener("click", () => {
    final.style.display = "none"
    verdict.classList.add("5050")
    hokm1.innerHTML = "مجرم دو دل است!!"
    finalImg.setAttribute("src", "images/panjah panjah1.jpg")
    hokm2.innerHTML = "جناب آقای صدرا پورکلهر، از آنجایی که همچنان خایه اعتراف کردن را ندارید باید گول زدن خود را کمتر و به حرف بزرگتر ها (بنده) گوش کنید."
})


finalBtn3.addEventListener("click", () => {
    final.style.display = "none"
    verdict.classList.add("rad")
    hokm1.innerHTML = "مجرم دنبال کیر است!"
    finalImg.setAttribute("src", "images/rad2.jpg")
    hokm2.innerHTML = "جناب آقای صدرا پورکلهر، شما دنبال کیر هستید. منتظر کیر بنده درون خود در سریع ترین زمان ممکن باشید."
})

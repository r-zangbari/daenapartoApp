
const Translation = document.getElementById('translite');
const TexTtranslite = document.getElementById('TexTtranslite');
const TexTtranslite2 = document.getElementById('TexTtranslite2');
const TexTtranslite3 = document.getElementById('TexTtranslite3');


var Ftext = `امروز میدانم اگر بخواهم می شود و اگر مغلوب نفس خویش شوم و به خواسته های آن عمل کنم خواسته ای که جز در این دنیا نیست ، خواسته هایی برای لذت بردن در این دنیا !
 و گاه چشمانت را بر روی حقیقت می بندی و گوش هایت را با پنبه پر میکنی و تنها صدا های خبیثی را که از اطراف و درونت به گوش میرسند توجه میکنی !
 آنجاست که به زمان توجه نمی کنی و تنها آن زمان را مغلوب خواسته های نفسانیت کردی !
 و من با صدای بلند می گویم مغلوب شده ای !`


var Etext = `Today, I know that if I want to, I can succeed. But if I succumb to my own desires and act on them—desires that only pertain to this world,
 desires for worldly pleasures—and sometimes close my eyes to the truth and fill my ears with cotton, only listening to the evil voices from within and around me,
  that’s when I lose track of time and become enslaved to my desires. And I loudly declare, you have been defeated `

var Ftext2 = `ساعتی می خواهم بنویسم ، ساعتی میخواهم آواز بخوانم ، ساعتی میخواهم نقاشی بکشم ، ساعتی میخواهم دنیا را بشناسم 
  ، ... و ساعتی هم میخواهم هیچ کاری نکنم ! و بدتر از آن زمانی است که همه ی آن ها را هم زمان می خواهم 
  ، وقتی در انجام آن ها ناتوان می مانم گیج می شوم به خواب میروم و پس از بیدار شدن مظطرب ، حالا چه می شود...`
  
var Etext2 = `For an hour, I want to write. For an hour, I want to sing. For an hour, I want to paint. For an hour,
 I want to understand the world... And for an hour, I want to do nothing!
  The worst is when I want to do all these things at the same time. When I find myself unable to do them,
   I get confused and fall asleep. After waking up, I feel anxious, wondering what will happen next...`

var Ftext3 = `چه خوش بود اگر امروز نبود/ امروز در پس دیروز نبود`
   
var Etext3 = `How wonderful it would be if today didn’t exist, if today were not behind yesterday.`

function transliteBN (){
    if(Translation.innerHTML == "Translation"){
        TexTtranslite.innerHTML = Etext;
        TexTtranslite2.innerHTML = Etext2;
        Translation.innerHTML = "ترجمه";
        TexTtranslite3.innerHTML = Etext3;
    }else{
        TexTtranslite.innerHTML = Ftext;
        TexTtranslite2.innerHTML = Ftext2;
        Translation.innerHTML = "Translation";
        TexTtranslite3.innerHTML = Ftext3;
        
    }
        
}




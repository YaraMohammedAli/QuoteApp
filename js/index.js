var lastIndex;




var quots =[' "Be yourself; everyone else is already taken." -Oscar Wilde ',
    ' “Two things are infinite: the universe and human stupidity; and I am not sure about the universe.” -Albert Einstein ',
    ' “A room without books is like a body without a soul.”  -Marcus Tullius Cicero ' ,
    ' “Be who you are and say what you feel, because those who mind do not matter, and those who matter do not mind.” -Bernard M. Baruch ' ,
    ' “You know you are in love when you can not fall asleep because reality is finally better than your dreams.”  -Dr. Seuss ',
    ' “You only live once, but if you do it right, once is enough.” -Mae West ' ,
    ' “In three words I can sum up everything I have learned about life: it goes on.” -Robert Frost ' ,
    ' “If you want to know what a man`s like, take a good look at how he treats his inferiors, not his equals.” -J.K. Rowling, Harry Potter and the Goblet of Fire ',
    ' “If you tell the truth, you don`t have to remember anything.” -Mark Twain ',
    ' “Always forgive your enemies; nothing annoys them so much.” -Oscar Wilde ',
    ' “A friend is someone who knows all about you and still loves you.” -Elbert Hubbard ' ,
    ' “Live as if you were to die tomorrow. Learn as if you were to live forever.”-Mahatma Gandhi ',
    ' “We accept the love we think we deserve.” -Stephen Chbosky, The Perks of Being a Wallflower '
]

function showQuotes(){
    var randomIndex ;
    do{
        randomIndex = Math.floor(Math.random() * quots.length)
    }while(randomIndex==lastIndex);

    document.getElementById('quote').innerHTML = quots[randomIndex];

    lastIndex = randomIndex;
}

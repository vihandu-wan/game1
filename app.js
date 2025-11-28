let firstCard=randomnumber()
let secondCard=randomnumber()
let sum=0 
let hashBlackValue=false
let isAlive=false
let cards=[]
let message=document.getElementById("message")
let card=document.getElementById("card")
let sum1=document.getElementById("Sum")
let msg=null;

details={
    name:"Vihandu", price:500
}

let price1=document.getElementById("price")
price1.innerText=details.name+" :"+details.price

function randomnumber(){
    let num= Math.floor((Math.random()*13)+1)

    if(num===1){
        return 11
    }else if(num===12 || num==13){
        return 10
    }else{
        return num
    }
}

function startgame(){
    if(sum===0){
        isAlive=true
        firstCard=randomnumber()
        secondCard=randomnumber()
        sum=firstCard+secondCard
        cards=[firstCard,secondCard]
        rendergame()


    }
}
function rendergame(){
    if(isAlive===true && hashBlackValue===false){
        if(sum<21){
            msg="Do you want to draw a new card?"
        }else if(sum==21){
            msg="Whoo! you've got Blackjack!"
            hashBlackValue=true
        }else{
            msg="You're out of the game!"
            isAlive=false
        }
        message.textContent=msg
        sum1.textContent="Sum : "+sum
        card.textContent="Card :"
        for(let i=0; i<cards.length;i+=1){

            card.textContent+=cards[i]+", "
        }
    }
}


function newCard(){
    let card=randomnumber()
    cards.push(card)
    sum+=card
    rendergame()
}
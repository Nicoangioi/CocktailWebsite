let indice = 0; //indice corrente delle slide
const slides = document.querySelectorAll(".review_text_container"); //costante che fa riferimento alle slide dentro il carosello

function cambiaSlide(direzione){

    //rimuovo la classe attiva in modo che appena viene cliccata la freccia, quella attualmente attiva venga cambiata
    slides[indice].classList.remove("active");

    //calcola il nuovo indice, che mi viene passato dalla freccia in modo che posso capire se voglio andare avanti o indietro
    indice += direzione;

    //se andiamo oltre il numero delle slide, ritorniamo alla prima slide
    if(indice >= slides.length){
        indice = 0;
    } 


    //se cerchiamo di tornare troppo indietro, andiamo all'ultima
    if(indice < 0){
        indice = slides.length - 1;
    }

    //aggiungo al nuovo indice la classe attiva in modo che il carosello si aggiorni
    slides[indice].classList.add("active");
}


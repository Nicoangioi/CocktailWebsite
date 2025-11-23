// --- Variabili ---
let cocktails = [];        //contiene tutto il json
let filters_cocktails = [];  //contiene i dati filtrati
let current_page = 1; //tiene conto della pagina in cui ci troviamo
const element_for_page = 5; //tiene conto di quanti elementi stampare a pagina

// --- dom ---
const product_form = document.querySelector(".product_form"); //div in cui inserire le card
const pagination_container = document.querySelector('.pagination_container'); //div in cui ci andrà la paginazione
const search_input = document.querySelector('.search_bar');  //input di ricerca

// --- fetch ---
fetch('cocktail.json')
    //se va a buon fine ottengo la risposta in json
    .then(response => response.json())
    .then(data => {
        //prendo il json
        cocktails = data.menu_cocktail;
        //per il momento i dati filtrano sono tutto il json
        filters_cocktails = cocktails;
        updatePage();
    })
    .catch(error => console.error("Errore: ", error));

// funzione per aggiornare le pagine
function updatePage() {
    //intervallo in cui prendere i dati
    const start = (current_page - 1) * element_for_page; //calcolo punto di partenza
    const end = start + element_for_page; //calcolo punto di fine
    
    //acquisisco i dati da mostrare
    const cocktail_to_show = filters_cocktails.slice(start, end);
    
    //mostro i dati e attivo la paginazione
    renderCocktails(cocktail_to_show);
    renderPagination();
}

// funzione che in base alla lista stampa i dati
function renderCocktails(list) {
    // Cerchiamo se esiste già un contenitore e lo rimuoviamo prima di crearne uno nuovo
    const existingContainer = document.querySelector('.card_results_container');
    if (existingContainer) {
        existingContainer.remove();
    }

    //creo il container principale
    const card_results_container = document.createElement('div');
    card_results_container.className = 'card_results_container';
    
    
    //inseriamo le card e la paginazione nel form dei prodotti
    product_form.insertBefore(card_results_container, pagination_container); 

    //se la lista di dati risulta vuota stampo messaggio di errore
    if (list.length === 0) {
        card_results_container.innerHTML = '<h2>Nessun cocktail trovato</h2>';
        return;
    }

    // ciclo i dati
    list.forEach(element => {
        
        //Stampo le card
        const card = document.createElement('div');
        card.className = 'card';

        const img_container = document.createElement('div');
        img_container.className = 'img_container';

        const img = document.createElement('img');
        img.src = element.immagine;

        const text_container = document.createElement('div');
        text_container.className = 'text_container';

        const product_name = document.createElement('h1');
        product_name.textContent = element.nome;
        
        const product_description = document.createElement('h4');
        product_description.textContent = element.descrizione;

        const review_price_container = document.createElement('span');
        review_price_container.className = 'review_price_container';

        const reviews_voting = document.createElement('h3');
        const price = document.createElement('h1');

        const reviews_star = document.createElement('span');
        reviews_star.className = 'star';
        reviews_star.textContent = '★';

        const reviews_div = document.createElement('div');
        reviews_div.className = 'reviews_div';

        reviews_voting.textContent = element.recensione.voto;
        reviews_voting.classList = 'reviews_voting';
        
        price.textContent = '£' + element.prezzo;
        price.classList = 'price';


        card_results_container.appendChild(card);

        card.appendChild(img_container);
        img_container.appendChild(img);

        card.appendChild(text_container);
        text_container.appendChild(product_name);
        text_container.appendChild(product_description);
        text_container.appendChild(review_price_container);

        review_price_container.appendChild(reviews_div);
        reviews_div.appendChild(reviews_star);
        reviews_div.appendChild(reviews_voting);
        review_price_container.appendChild(price);
    });
}

// funzione che implementa la paginazione
function renderPagination() {
    pagination_container.innerHTML = '';

    //calcola il numero di pagine
    const num_pages = Math.ceil(filters_cocktails.length / element_for_page);

    if (num_pages <= 1) return; 

    //per ogni numero di pagina 
    for (let i = 1; i <= num_pages; i++) {
        //costriusco un bottone
        const btn = document.createElement('button');
        //ci stamp il numero della pagina
        btn.textContent = i;
        btn.className = 'page_btn';

        //se è la pagina corrente aggiungo come classa active
        if (i === current_page) btn.classList.add('active');

        //se il bottone viene premuto cambio pagina corrente e aggiorno le pagine con la funzione
        btn.addEventListener('click', () => {
            current_page = i;
            updatePage();
            //scrollo in alto quando cambio pagina per andare su al primo elemento
            product_form.scrollIntoView({ behavior: 'smooth' });
        });
        pagination_container.appendChild(btn);
    }
}

// funzione per effettuare la ricerca
search_input.addEventListener('input', (e) => {
    //prendo l'elemento ricercato
    const elem = e.target.value.toLowerCase();
    //ottengo gli elementi
    filters_cocktails = cocktails.filter(item => item.nome.toLowerCase().includes(elem));
    //imposto la pagina corrente ad uno
    current_page = 1;
    //aggiorno le pagine
    updatePage();
});






/*
fetch('cocktail.json')
    .then(risposta => {
        return risposta.json();
    })
    .then(dati => {

        const listaCocktail = dati.menu_cocktail;

        listaCocktail.forEach(element => {
            const card_results_container = document.createElement('div');
            card_results_container.className = 'card_results_container';

            const card = document.createElement('div');
            card.className = 'card';


            const img_container = document.createElement('div');
            img_container.className = 'img_container';

            const img = document.createElement('img');
            img.src = element.immagine;


            const text_container = document.createElement('div');
            text_container.className = 'text_container';

            const product_name = document.createElement('h1');
            product_name.textContent = element.nome;
            const product_description = document.createElement('h4');
            product_description.textContent = element.descrizione;


            const review_price_container = document.createElement('span');
            review_price_container.className = 'review_price_container';

            const reviews_voting = document.createElement('h3');
            const price = document.createElement('h1');

            const reviews_star = document.createElement('span');
            reviews_star.className = 'star';
            reviews_star.textContent = '★';

            const reviews_div = document.createElement('div');
            reviews_div.className = 'reviews_div';


            reviews_voting.textContent = element.recensione.voto;
            reviews_voting.classList = 'reviews_voting';
            price.textContent = '£' + element.prezzo;
            price.classList = 'price';



            const product_form = document.querySelector(".product_form");
            product_form.appendChild(card_results_container);

            card_results_container.appendChild(card);

            card.appendChild(img_container);

            img_container.appendChild(img);

            card.appendChild(text_container);

            text_container.appendChild(product_name);
            text_container.appendChild(product_description);
            text_container.appendChild(review_price_container);

            review_price_container.appendChild(reviews_div);
            reviews_div.appendChild(reviews_star);
            reviews_div.appendChild(reviews_voting);
            review_price_container.appendChild(price);
        });


    })
    .catch(errore => {
        console.log(errore);
    })
        */
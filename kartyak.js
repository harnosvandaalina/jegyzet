import { megjelenit } from "./kartya.js";
export function kartyak(lista){
    const ARTICLEELEM = document.querySelector("article"); //kivalasztja az article elemet, ahova a kartyakat akarja beszurni
    ARTICLEELEM.innerHTML = ""; //kiuriti a korabbi article tartalmat
    for (let index = 0; index < lista.length; index++) { //vegigmegy a listan
        megjelenit(lista[index], ARTICLEELEM, index); //meghiuvja az importalt fuggvenyt minden egyes allatnal atadva neki az aktualis adatokatk, a celhelyet es a sorszamot(index)
    }
    atlagEletkor(lista) //meghivja az atlageletkor(lista) fuggvenyt
}

export function atlagEletkor(lista){
    const ATLAGELEM = document.querySelector("#atlag"); //megkeresi az idval ellatott html elemet ahova za eredmenyt irni fogja 

    let osszEletkor = lista.reduce(function(ossz, a){ //reduce metodus vegigjarja a lisat es az ossz valtozoban gyujti az osszes allat atlagEletkor erteket, a vegen a 0 a kezdoertek
        return ossz + a.atlagEletkor
    },0)

    ATLAGELEM.innerHTML = `<h4><strong>Átlagéletkor: </strong>${Math.round(osszEletkor/lista.length)} év</h4>` //az osszeletkort elosztja a lista hosszaval, amajd a math.rounddal a legkozelebbi szamra kerekiti
}

export function szuroEsemenyek(ALLATLISTA = []){
    const BUTTONELEMEK = document.querySelectorAll(".szurok button"); //osszegyujti az osszes gombot a .szurok osztalyu elmeen belul 

    for (let index = 0; index < BUTTONELEMEK.length; index++) {
        BUTTONELEMEK[index].addEventListener("click", function (event){ // egy ciklussal minden gombra ratesz egy click esemenyt
            BUTTONELEMEK.forEach(function(b){ //kattintaskor a foreach ciklus minden gombrol leveszi az active css osztalyt
                b.classList.remove("active");
            });
            event.target.classList.add("active"); //csak arra gombra teszi ra amire eppen kattintottak
            console.log(event.target.id);
            let szuroErtek = event.target.id // lekeri a gomb azonositojat, ami meghatarozza a szures alapjat
            if (szuroErtek === "ossz"){ // az "ossz" meghivja a kartyak fuggvenyt a teljes listaval 
                kartyak(ALLATLISTA);
            }else{
                const SZURTLISTA = ALLATLISTA.filter(function (elem){ // a filter metodussal letrehoz egy uj listat amely csak azokat az elemeket tartalmazza, ahol az allat tipus tulajdonsaga megegyezik a gomb id-javal
                    return elem.tipus == szuroErtek;
                });
                kartyak(SZURTLISTA); //meghivja a kartyak fuggvenyt a mar megszurt listaval, igy a weboldalon csak a kivalasztott allatok jelennek meg 
            }
        });
    }
}

export function rendezesek (ALLATLISTA = []){
    const BUTTONELEMEK = document.querySelectorAll(".rendezes button");

    BUTTONELEMEK[0].addEventListener("click", function(event){ //nev szerint novekvo, a sort() megvizsgalja a fajnev karakterlancokat, ha az elso kisebb, mint a masodik -1et ad vissza(elorebb sorola) 

        ALLATLISTA.sort(function(a, b){ 
            if (a.fajnev < b.fajnev) return -1;
            if (a.fajnev > b.fajnev) return 1;
            return 0;
        });
        console.log(ALLATLISTA);
        kartyak(ALLATLISTA);
    });

    BUTTONELEMEK[1].addEventListener("click", function(event){ //nev szerint csokkento, ha a nev nagyobb elorebb kerul

        ALLATLISTA.sort(function(a, b){
            if (a.fajnev > b.fajnev) return -1;
            if (a.fajnev < b.fajnev) return 1;
            return 0;
        });
        console.log(ALLATLISTA);
        kartyak(ALLATLISTA);
    });

    BUTTONELEMEK[2].addEventListener("click", function(event){ //eletkor szerint novekvo, kivonja az a eletkorbol a b eletkorat, ha az eredmeny negativ , az allat elorebb kerul a listaban

        ALLATLISTA.sort(function(a, b){
            return a.atlagEletkor-b.atlagEletkor;
        });
        console.log(ALLATLISTA);
        kartyak(ALLATLISTA);
    });

    BUTTONELEMEK[3].addEventListener("click", function(event){ // eletkor szerint csokenno, forditva vonja ki oket, igy a legidosebb allat kerul a lista elejere

        ALLATLISTA.sort(function(a, b){
            return b.atlagEletkor-a.atlagEletkor;
        });
        console.log(ALLATLISTA);
        kartyak(ALLATLISTA); // rendezes utan a kod meghivja a kartyak fuggvenyt, hogy a kepernyon is frissuljon a sorrend
    });
}

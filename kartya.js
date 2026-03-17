export function megjelenit(
    obj = {fajnev, kepUrl, tipus, elohely, atlagEletkor, kulonlegesseg}, //letrehozok egy listat
    szuloelem, //html elem
    id, //egyedi azonosito
)
    {//egy kartya formatumot hozzok letre es a listanak az elemeire hivatkozva rakom ossze
      let szoveg = `
      <div class= "card" id="c_${id}">
        <h2>${obj.fajnev}</h2>
        <img src="${obj.kepUrl}" alt=${obj.fajnev}></>
        <h3>${obj.tipus}</h3>
        <p class="elohely">${obj.elohely}</p>
        <p><strong>Átlagos életkor:</strong>${obj.atlagEletkor}</p>
        <p class="kulon">${obj.kulonlegesseg}</p>
      </div>
      `;   
        szuloelem.innerHTML += szoveg;
    }

